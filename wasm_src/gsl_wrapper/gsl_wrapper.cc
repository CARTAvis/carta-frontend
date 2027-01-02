#include <emscripten.h>
#include "gsl/gsl_math.h"
#include "gsl/gsl_filter.h"
#include "gsl/gsl_vector.h"
#include "gsl/gsl_sf_trig.h"
#include "gsl/gsl_statistics.h"
#include "gsl/gsl_statistics_double.h"
#include "gsl/gsl_sort_int.h"
#include <math.h>
#include "gsl/gsl_fit.h"
#include "gsl/gsl_multifit.h"
#include <stdlib.h>
#include <stdio.h>
#include <gsl/gsl_matrix.h>
#include <gsl/gsl_blas.h>
#include <gsl/gsl_linalg.h>
#include <gsl/gsl_multifit_nlinear.h>
#include <algorithm>
#include <cmath>
#include <iostream>
#include <string.h>
#include <vector>

extern "C" {

int EMSCRIPTEN_KEEPALIVE linearRegression(const double *x, const double *y, size_t n, double *c0, double *c1, double *cov00, double *cov01, double *cov11, double *sumsq) {
    return gsl_fit_linear(x, 1, y, 1, n, c0, c1, cov00, cov01, cov11, sumsq);
}

int EMSCRIPTEN_KEEPALIVE filterBoxcar(double* yInArray, const int N, double* yOutArray, const int kernel) {
    int status = 0;    /* return value: 0 = success */
    gsl_vector_view yIn = gsl_vector_view_array(yInArray, N);
    double* window = new double[kernel];
    size_t H, J;
    if (kernel % 2 == 0) {
        H = kernel / 2 - 1;
        J = kernel - H - 1;
    } else {
        H = (kernel - 1) / 2;
        J = (kernel - 1) / 2;
    }

    for (size_t i = 0; i < N; ++i) {
        // set edge values NaN
        if (i < H || i + J >= N) {
            yOutArray[i] = NAN;
            continue;
        }
        size_t wsize = gsl_movstat_fill(GSL_MOVSTAT_END_PADZERO, &yIn.vector, i, H, J, window);
        yOutArray[i] = gsl_stats_mean(window, 1, wsize);
    }


    delete[] window;

    return status;
}

int EMSCRIPTEN_KEEPALIVE filterGaussian(double* yInArray, const int N, double* yOutArray, const int kernel, const double alpha) {
    int status = 0;    /* return value: 0 = success */
    gsl_vector_view yIn = gsl_vector_view_array(yInArray, N);
    gsl_vector_view yOut = gsl_vector_view_array(yOutArray, N);
    gsl_filter_gaussian_workspace* w = gsl_filter_gaussian_alloc(kernel);

    gsl_filter_gaussian(GSL_FILTER_END_PADZERO, alpha, 0, &yIn.vector, &yOut.vector, w);

    // set edge values NaN. The half window can be wider than the data.
    for (int i = 0; i < std::min(kernel / 2, N); i++) {
        yOutArray[i] = NAN;
        yOutArray[N - 1 - i] = NAN;
    }

    gsl_filter_gaussian_free(w);

    return status;
}

double hanningWindow(const size_t n, double window[], void* params) {
    double val = 0;
    double sum = 0;

    for (size_t i = 0; i < n; i++) {
        double hanningVal = (0.5 * (1 - gsl_sf_cos(2 * M_PI * (i + 1) / (n + 1))));
        val += hanningVal * window[i];
        sum += hanningVal;
    }

    return val / sum;
}

int EMSCRIPTEN_KEEPALIVE filterHanning(double* yInArray, const int N, double* yOutArray, const int kernel) {
    int status = 0;    /* return value: 0 = success */
    gsl_vector_view yIn = gsl_vector_view_array(yInArray, N);
    gsl_vector_view yOut = gsl_vector_view_array(yOutArray, N);
    gsl_movstat_workspace* w = gsl_movstat_alloc(kernel);
    gsl_movstat_function F;

    F.function = hanningWindow;
    gsl_movstat_apply(GSL_MOVSTAT_END_PADZERO, &F, &yIn.vector, &yOut.vector, w);

    // set edge values NaN. The half window can be wider than the data.
    for (int i = 0; i < std::min(kernel / 2, N); i++) {
        yOutArray[i] = NAN;
        yOutArray[N - 1 - i] = NAN;
    }


    gsl_movstat_free(w);

    return status;
}

int EMSCRIPTEN_KEEPALIVE filterDecimation(double* xInArray, double* yInArray, const int inN, double* xOutArray, double* yOutArray, const int outN, const int decimationWidth) {
    int status = 0;    /* return value: 0 = success */
    int* indexArray = new int[outN];
    int remainder = inN % decimationWidth;

    for (size_t i = 0; i <= inN / decimationWidth; i++) {

        if (i == inN / decimationWidth && (remainder == 0 || remainder == 1)) {
            // remainder = 0, the last data of yIn has already been handled when i = inN / decimationWidth - 1
            // remainder = 1, only 1 data remains, so there is no need to perform min/max search
            if (remainder == 1) {
                indexArray[outN - 1] = inN - 1;
            }
            break;
        }

        int localWidth = decimationWidth;
        if (i == inN / decimationWidth && remainder > 1) {
            localWidth = remainder;
        }

        size_t minIndex, maxIndex;
        gsl_stats_minmax_index(&maxIndex, &minIndex, &yInArray[i * decimationWidth], 1, localWidth);

        indexArray[i*2] = i * decimationWidth + minIndex;
        indexArray[i*2 + 1] = i * decimationWidth + maxIndex;
        if (minIndex == maxIndex) {
            indexArray[i*2 + 1] = i * decimationWidth + (localWidth - 1);
        }
    }

    gsl_sort_int(indexArray, 1, outN);

    for (size_t i = 0; i < outN; i++) {
        xOutArray[i] = xInArray[indexArray[i]];
        yOutArray[i] = yInArray[indexArray[i]];
    }

    delete[] indexArray;

    return status;
}

int EMSCRIPTEN_KEEPALIVE filterBinning(double* inputArray, const int N, double* outputArray, const int binWidth) {
    int status = 0;    /* return value: 0 = success */

    for (size_t i = 0; i < N / binWidth; i++) {
        outputArray[i] = gsl_stats_mean(&inputArray[i * binWidth], 1, binWidth);
    }

    if (N % binWidth != 0) {
        size_t lastBin = floor(N / binWidth);
        outputArray[lastBin] = gsl_stats_mean(&inputArray[lastBin * binWidth], 1, N % binWidth);
    }

    return status;
}

int EMSCRIPTEN_KEEPALIVE filterSavitzkyGolay(double* xInArray, double* yInArray, const int N, double* yOutArray, const int kernel, const int order) {
    int status = 0;    /* return value: 0 = success */

    gsl_vector_view yIn = gsl_vector_view_array(yInArray, N);
    // The window is symmetric, so an even kernel takes one more sample.
    size_t H = kernel / 2;
    double* window = new double[2 * H + 1];

    size_t cNum = order + 1;

    for (size_t i = 0; i < N; ++i) {
        size_t wsize = gsl_movstat_fill(GSL_MOVSTAT_END_PADZERO, &yIn.vector, i, H, H, window);
        
        // set edge values NaN
        if (i < H || i > N - 1 - H) {
            yOutArray[i] = NAN;
            continue;
        }

        if (order != 1 ) {
            double chisq;
            gsl_matrix *X, *cov;
            gsl_vector_view y;
            gsl_vector *w, *c;

            X = gsl_matrix_alloc (wsize, cNum);
            y = gsl_vector_view_array(window, wsize);
            w = gsl_vector_alloc (wsize);
            c = gsl_vector_alloc (cNum);
            cov = gsl_matrix_alloc (cNum, cNum);

            // Fit around the center of the window, in units of its half width. The powers of a large x,
            // such as a frequency in GHz, are too close to each other for the fit.
            const double center = xInArray[i];
            double halfWidth = 0.0;
            for (size_t j = 0; j < wsize; j++) {
                const double dist = std::abs(xInArray[(i - H) + j] - center);
                if (isfinite(dist) && dist > halfWidth) {
                    halfWidth = dist;
                }
            }
            const double scale = halfWidth > 0.0 ? halfWidth : 1.0;

            for (size_t j = 0; j < wsize; j++) {
                const double val = (xInArray[(i - H) + j] - center) / scale;
                double power = 1.0;
                for (size_t k = 0; k < cNum; k++) {
                    gsl_matrix_set(X, j, k, power);
                    power *= val;
                }
                gsl_vector_set(w, j, 0.2);
            }

            gsl_multifit_linear_workspace * work = gsl_multifit_linear_alloc (wsize, cNum);
            gsl_multifit_wlinear (X, w, &y.vector, c, cov, &chisq, work);

            // The other terms are 0 at the center
            yOutArray[i] = gsl_vector_get(c, 0);

            gsl_multifit_linear_free (work);

            gsl_matrix_free (X);
            gsl_vector_free (w);
            gsl_vector_free (c);
            gsl_matrix_free (cov);
        } else {
            double c0, c1, cov00, cov01, cov11, chisq;
            double* x = new double[wsize];
            double* w = new double[wsize];
            const double center = xInArray[i];
            for (size_t s = 0; s < wsize; s++) {
                x[s] = xInArray[(i - H) + s] - center;
                w[s] = 0.2;
            }

            gsl_fit_wlinear (x, 1, w, 1, window, 1, wsize, &c0, &c1, &cov00, &cov01, &cov11, &chisq);
            yOutArray[i] = c0; // best fit at center (x == 0)

            delete[] x;
            delete[] w;
        }
    }
    delete[] window;

    return status;
}

struct fitData
{
  double *t;
  double *y;
  size_t n;
  size_t component;
  int function;
  double **inputs;
  double *orderInputs;
  int **lockedInputs;
  int *lockedOrderInputs;
  gsl_matrix *parameterIndexes;
  gsl_vector *orderParameterIndexes;
};

char logBuffer[8192];

/* y = amp * exp( -4ln2[(x - center)/ fwhm]^2 */
double gaussian(const double amp, const double center, const double fwhm, const double x)
{
  return (amp * exp(-4 * log(2.0) * pow((x - center) / fwhm, 2)));
}

/* y = amp * (0.5fwhm)^2 / [(x - center)^2 + (0.5fwhm)^2] */
double lorentzian(const double amp, const double center, const double fwhm, const double x)
{
  return (amp * 0.25 * pow(fwhm, 2) / (pow(x - center, 2) + 0.25 * pow(fwhm, 2)));
}

int func_f (const gsl_vector * x, void *params, gsl_vector * f) {
    struct fitData *d = (struct fitData *) params;

    for (size_t i = 0; i < d->n; ++i)
    {
        double ti = d->t[i];
        double yi = d->y[i];
        double y = 0;
        for (size_t j = 0; j <  d->component; ++j )
        {
            int *lockedInput = d->lockedInputs[j];
            double amp, center, fwhm;
            if (lockedInput[0] == 0) {
                amp = gsl_vector_get(x, gsl_matrix_get(d->parameterIndexes, j, 0));
            } else {
                amp = d->inputs[j][0];
            }

            if (lockedInput[1] == 0) {
                center = gsl_vector_get(x, gsl_matrix_get(d->parameterIndexes, j, 1));
            } else {
                center = d->inputs[j][1];
            }

            if (lockedInput[2] == 0) {
                fwhm = gsl_vector_get(x, gsl_matrix_get(d->parameterIndexes, j, 2));
            } else {
                fwhm = d->inputs[j][2];
            }

            if (d->function == 0) {
                y = y + gaussian(amp, center, fwhm, ti);
            } else if (d->function == 1) {
                y = y + lorentzian(amp, center, fwhm, ti);
            }
        }

        double yIntercept, slope;
        if (d->lockedOrderInputs[0] == 0) {
            yIntercept = gsl_vector_get(x, gsl_vector_get(d->orderParameterIndexes, 0));
        } else {
            yIntercept = d->orderInputs[0];
        }
        if (d->lockedOrderInputs[1] == 0) {
            slope = gsl_vector_get(x, gsl_vector_get(d->orderParameterIndexes, 1));
        } else {
            slope = d->orderInputs[1];
        }

        y = y + slope * ti + yIntercept;
        gsl_vector_set(f, i, yi - y);
    }

    return GSL_SUCCESS;
}

void
solve_system(gsl_vector *x, gsl_multifit_nlinear_fdf *fdf, gsl_multifit_nlinear_parameters *params, gsl_matrix *covar, gsl_vector *residual)
{
  const gsl_multifit_nlinear_type *T = gsl_multifit_nlinear_trust;
  const size_t max_iter = 200;
  const double xtol = 1.0e-8;
  const double gtol = 1.0e-8;
  const double ftol = 1.0e-8;
  const size_t n = fdf->n;
  const size_t p = fdf->p;
  gsl_multifit_nlinear_workspace *work = gsl_multifit_nlinear_alloc(T, params, n, p);
  gsl_vector * f = gsl_multifit_nlinear_residual(work);
  gsl_vector * y = gsl_multifit_nlinear_position(work);
  int info;
  double chisq0, chisq, rcond;

  /* initialize solver */
  gsl_multifit_nlinear_init(x, fdf, work);

  /* store initial cost */
  gsl_blas_ddot(f, f, &chisq0);

  /* iterate until convergence */
  gsl_multifit_nlinear_driver(max_iter, xtol, gtol, ftol, NULL, NULL, &info, work);

  /* compute covariance of best fit parameters */
  gsl_matrix *J = gsl_multifit_nlinear_jac(work);
  gsl_multifit_nlinear_covar (J, 0.0, covar);

  /* store final cost */
  gsl_blas_ddot(f, f, &chisq);

  /* store cond(J(x)) */
  gsl_multifit_nlinear_rcond(&rcond, work);

  gsl_vector_memcpy(x, y);
  gsl_vector_memcpy(residual, f);

  /* print summary */
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " summary from method '%s/%s'\n", gsl_multifit_nlinear_name(work), gsl_multifit_nlinear_trs_name(work));
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " number of iterations = %zu\n", gsl_multifit_nlinear_niter(work));
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " function evaluations = %zu\n", fdf->nevalf);
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " Jacobian evaluations = %zu\n", fdf->nevaldf);
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " reason for stopping  = %s\n", (info == 1) ? "small step size" : "small gradient");
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " initial |f(x)|       = %f\n", sqrt(chisq0));
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " final |f(x)|         = %f\n", sqrt(chisq));
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " initial cost         = %.12e\n", chisq0);
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " final cost           = %.12e\n", chisq);
  snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " final cond(J)        = %.12e\n", 1.0 / rcond);

  gsl_multifit_nlinear_free(work);
}

/* return the number of unlocked parameters */
size_t setParametersIndexMatrix(int **lockedInputs, gsl_matrix *parameterIndexes, const int componentN, int *lockedOrderInputs, gsl_vector *orderParameterIndexes) {
    size_t n = 0;

    if (lockedOrderInputs[0] == 0) {
        gsl_vector_set(orderParameterIndexes, 0, n);
        n++;
    }

    if (lockedOrderInputs[1] == 0) {
        gsl_vector_set(orderParameterIndexes, 1, n);
        n++;
    }

    for (size_t i = 0; i < componentN; ++i) {
        for (size_t j = 0; j < 3; ++j) {
            if (lockedInputs[i][j] == 0) {
                gsl_matrix_set(parameterIndexes, i, j, n);
                n++;
            }
        }
    }
    return n;
}

char * EMSCRIPTEN_KEEPALIVE fitting(
    double* xInArray, double* yInArray, const int dataN,
    double **inputs, int **lockedInputs, const int componentN,
    int function, double* orderInputs, int* lockedOrderInputs,
    double* ampOut, double* centerOut, double* fwhmOut, double* orderInputsOut, double* integralOut, double* residualOut) {
    snprintf(logBuffer, sizeof(logBuffer), "");
    if (function == 0) {
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " Gaussian function fitting with %d component(s)\n", componentN);
    } else if (function == 1) {
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " Lorentzian function fitting with %d component(s)\n", componentN);
    }

    gsl_vector *orderParameterIndexes = gsl_vector_alloc(2); // the vector to store the indexes of unlocked order inputs in the fitting parameters vector. [fdf.p]
    gsl_matrix *parameterIndexes = gsl_matrix_alloc(componentN, 3); // the matrix to store the indexes of unlocked inputs in the fitting parameters vector. [fdf.p]

    const size_t n = dataN;  /* number of data points to fit */
    const size_t p = setParametersIndexMatrix(lockedInputs, parameterIndexes, componentN, lockedOrderInputs, orderParameterIndexes);  /* number of model parameters */

    gsl_vector *f = gsl_vector_alloc(n); // vector of data points
    gsl_vector *x = gsl_vector_alloc(p); // vector of parameters(unlocked input)
    gsl_vector *residual = gsl_vector_alloc(n); // vector of residual
    gsl_matrix *covar = gsl_matrix_alloc (p, p); // matrix of covariance
    gsl_multifit_nlinear_fdf fdf;
    gsl_multifit_nlinear_parameters fdf_params = gsl_multifit_nlinear_default_parameters();
    struct fitData fit_data;

    fit_data.t = xInArray;
    fit_data.y = yInArray;
    fit_data.n = n;
    fit_data.component = componentN;
    fit_data.function = function;
    fit_data.inputs = inputs;
    fit_data.orderInputs = orderInputs;
    fit_data.lockedInputs = lockedInputs;
    fit_data.lockedOrderInputs = lockedOrderInputs;
    fit_data.parameterIndexes = parameterIndexes;
    fit_data.orderParameterIndexes = orderParameterIndexes;

    /* define function to be minimized */
    fdf.f = func_f;
    fdf.df = NULL;
    fdf.fvv = NULL;
    fdf.n = n;
    fdf.p = p;
    fdf.params = &fit_data;

    /* starting point */
    size_t parameterIndex = 0;
    if (lockedOrderInputs[0] == 0) {
        gsl_vector_set(x, parameterIndex, orderInputs[0]);
        parameterIndex++;
    }
    if (lockedOrderInputs[1] == 0) {
        gsl_vector_set(x, parameterIndex, orderInputs[1]);
        parameterIndex++;
    }

    for (size_t i = 0; i < componentN; ++i)
    {
        for (size_t j = 0; j < 3; ++j)
        {
            if (lockedInputs[i][j] == 0) {
                gsl_vector_set(x, parameterIndex, inputs[i][j]);
                parameterIndex++;
            }
        }
    }

    fdf_params.trs = gsl_multifit_nlinear_trs_lm;
    solve_system(x, &fdf, &fdf_params, covar, residual);

    /* For an unweighted least-squares function f_i = (Y(x, t_i) - y_i)
       the covariance matrix should be multiplied by the variance of the residuals
       about the best-fit \sigma^2 = \sum (y_i - Y(x,t_i))^2 / (n-p)
       to give the variance-covariance matrix \sigma^2 C. */
    double residualVariance = 0;
    for (size_t i = 0; i < n; ++i)
    {
        residualVariance = residualVariance + pow(gsl_vector_get(residual, i), 2);
        residualOut[i] = gsl_vector_get(residual, i);
    }
    residualVariance = residualVariance / (n -p);

    size_t index;
    /* set fitting results of orderInputsOut(yIntercept, slope) */
    double yIntercept, yInterceptError, slope, slopeError;
    snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), "\n baseline\n");
    if (lockedOrderInputs[0] == 0) {
        index = gsl_vector_get(orderParameterIndexes, 0);
        yIntercept = gsl_vector_get(x, index);
        yInterceptError = sqrt(residualVariance * gsl_matrix_get(covar, index, index));
        orderInputsOut[0] = yIntercept;
        orderInputsOut[1] = yInterceptError;
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " y intercept          = %.12e @yUnit \u00b1 %.12e (%.3g%%)\n", yIntercept, yInterceptError, 100 * yInterceptError/ abs(yIntercept));
    } else {
        orderInputsOut[0] = orderInputs[0];
        orderInputsOut[1] = NAN;
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " y intercept  (fixed) = %.12e @yUnit\n", orderInputs[0]);
    }

    if (lockedOrderInputs[1] == 0) {
        index = gsl_vector_get(orderParameterIndexes, 1);
        slope = gsl_vector_get(x, index);
        slopeError = sqrt(residualVariance * gsl_matrix_get(covar, index, index));
        orderInputsOut[2] = slope;
        orderInputsOut[3] = slopeError;
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " slope                = %.12e @slopeUnit \u00b1 %.12e (%.3g%%)\n", slope, slopeError, 100 * slopeError/ abs(slope));
    } else {
        orderInputsOut[2] = orderInputs[1];
        orderInputsOut[3] = NAN;
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " slope        (fixed) = %.12e @slopeUnit\n", orderInputs[1]);
    }

    /* set fitting results of components(amp, center, fwhm) */
    double amp, center, fwhm, ampError, centerError, fwhmError, integral, integralError, sigmaAmpFwhm;
    for (size_t i = 0; i < componentN; ++i)
    {
        snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " component #%zu\n", i + 1);
        if (lockedInputs[i][0] == 0) {
            index = gsl_matrix_get(parameterIndexes, i, 0);
            amp = gsl_vector_get(x, index);
            ampError = sqrt(residualVariance * gsl_matrix_get(covar, index, index));
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " amp%zu                 = %.12e @yUnit \u00b1 %.12e (%.3g%%)\n", i + 1, amp, ampError, 100 * ampError / abs(amp));
        } else {
            amp = inputs[i][0];
            ampError = NAN;
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " amp%zu         (fixed) = %.12e @yUnit\n", i + 1, amp);
        }

        if (lockedInputs[i][1] == 0) {
            index = gsl_matrix_get(parameterIndexes, i, 1);
            center = gsl_vector_get(x, index);
            centerError = sqrt(residualVariance * gsl_matrix_get(covar, index, index));
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " center%zu              = %.12e @xUnit \u00b1 %.12e (%.3g%%)\n", i + 1, center, centerError, 100 * centerError / abs(center));
        } else {
            center = inputs[i][1];
            centerError = NAN;
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " center%zu      (fixed) = %.12e @xUnit\n", i + 1, center);
        }

        if (lockedInputs[i][2] == 0) {
            index = gsl_matrix_get(parameterIndexes, i, 2);
            fwhm = gsl_vector_get(x, index);
            fwhmError = sqrt(residualVariance * gsl_matrix_get(covar, index, index));
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " fwhm%zu                = %.12e @xUnit \u00b1 %.12e (%.3g%%)\n", i + 1, fwhm, fwhmError, 100 * fwhmError / abs(fwhm));
        } else {
            fwhm = inputs[i][2];
            fwhmError = NAN;
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " fwhm%zu        (fixed) = %.12e @xUnit\n", i + 1, fwhm);
        }

        if (function == 0) {
            integral = amp * abs(fwhm / (2 * sqrt(log(2.0)))) * sqrt(M_PI);
        } else if (function == 1) {
            integral = 0.5 * M_PI * amp * fwhm;
        }

        if (lockedInputs[i][0] == 1 && lockedInputs[i][2] == 1) {
            integralError = NAN;
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " integral of function = %.12e @integralUnit\n", integral);
        } else {
            if (lockedInputs[i][0] == 0 && lockedInputs[i][2] == 0) {
                sigmaAmpFwhm = residualVariance * gsl_matrix_get(covar, gsl_matrix_get(parameterIndexes, i, 0), gsl_matrix_get(parameterIndexes, i, 2));
                integralError = integral * sqrt(pow(ampError / amp, 2) + pow(fwhmError / fwhm, 2) + 2 * sigmaAmpFwhm / (amp * fwhm));
            } else if (lockedInputs[i][0] == 0) {
                integralError = integral * abs(ampError / amp);
            } else {
                integralError = integral * abs(fwhmError / fwhm);
            }
            snprintf(logBuffer + strlen(logBuffer), sizeof(logBuffer) - strlen(logBuffer), " integral of function ~= %.12e @integralUnit \u00b1 %.12e (%.3g%%)\n", integral, integralError, 100 * integralError / abs(integral));
        }

        ampOut[2 * i] = amp;
        ampOut[2 * i + 1] = ampError;
        centerOut[2 * i] = center;
        centerOut[2 * i + 1] = centerError;
        fwhmOut[2 * i] = fwhm;
        fwhmOut[2 * i + 1] = fwhmError;
        integralOut[2 * i] = integral;
        integralOut[2 * i + 1] = integralError;
    }

    gsl_vector_free(f);
    gsl_vector_free(x);
    gsl_vector_free(residual);
    gsl_matrix_free(covar);
    gsl_matrix_free(parameterIndexes);
    gsl_vector_free(orderParameterIndexes);

    return logBuffer;
}

/* The median of n values, whose order it changes. */
static float medianOf(float* values, size_t n) {
    std::nth_element(values, values + n / 2, values + n);
    return values[n / 2];
}

/* The background and rms of a sample without its outliers, by clipping at 3 sigma. Returns false when the sample is constant. */
static bool clippedStats(float* sample, size_t n, float* background, float* rms) {
    float deviations[256];
    double mean = medianOf(sample, n);
    for (size_t i = 0; i < n; ++i) {
        deviations[i] = fabs(sample[i] - mean);
    }
    double sigma = 1.4826 * medianOf(deviations, n);
    for (int iteration = 0; iteration < 4 && sigma > 0; ++iteration) {
        size_t count = 0;
        double sum = 0, squares = 0;
        for (size_t i = 0; i < n; ++i) {
            const double deviation = sample[i] - mean;
            if (fabs(deviation) <= 3 * sigma) {
                ++count;
                sum += deviation;
                squares += deviation * deviation;
            }
        }
        const double shift = sum / count;
        sigma = sqrt(squares / count - shift * shift);
        mean += shift;
    }
    *background = mean;
    *rms = sigma;
    return sigma > 0;
}

/* Interpolates between the centres of the blocks, for the pixel at an index. */
static void blockWeights(int index, int blockSize, int blockN, int* first, int* second, float* weight) {
    const float position = std::min(std::max((index + 0.5f) / blockSize - 0.5f, 0.0f), blockN - 1.0f);
    *first = position;
    *second = std::min(*first + 1, blockN - 1);
    *weight = position - *first;
}

/* Returns 1 when no block has enough pixels to measure. */
int EMSCRIPTEN_KEEPALIVE noiseMap(const float* image, const int width, const int height, const int blockSize, float* backgroundOut, float* rmsOut) {
    const int columns = (width + blockSize - 1) / blockSize;
    const int rows = (height + blockSize - 1) / blockSize;
    /* At most 16 x 16 pixels of a block, which give the noise to about 5% */
    const int step = (blockSize + 15) / 16;
    std::vector<float> blockBackground(columns * rows), blockRms(columns * rows), validBackground, validRms;
    std::vector<bool> isValid(columns * rows);
    for (int row = 0; row < rows; ++row) {
        for (int column = 0; column < columns; ++column) {
            float sample[256];
            size_t n = 0;
            const int top = std::min((row + 1) * blockSize, height), right = std::min((column + 1) * blockSize, width);
            for (int j = 0; row * blockSize + j * step < top; ++j) {
                for (int i = 0; column * blockSize + i * step < right; ++i) {
                    /* Shifted along each row and column, because every second pixel would miss a pattern of stripes */
                    const int x = std::min(column * blockSize + i * step + j % step, right - 1);
                    const int y = std::min(row * blockSize + j * step + i % step, top - 1);
                    const float value = image[(size_t)y * width + x];
                    if (std::isfinite(value)) {
                        sample[n++] = value;
                    }
                }
            }
            const int i = row * columns + column;
            isValid[i] = n >= 32 && clippedStats(sample, n, &blockBackground[i], &blockRms[i]);
            if (isValid[i]) {
                validBackground.push_back(blockBackground[i]);
                validRms.push_back(blockRms[i]);
            }
        }
    }
    if (validRms.empty()) {
        return 1;
    }
    const float medianBackground = medianOf(validBackground.data(), validBackground.size());
    const float medianRms = medianOf(validRms.data(), validRms.size());

    /* A block that is blank, or that stands out from its neighbours because it is full of emission, gets their median */
    std::vector<float> smoothBackground(columns * rows), smoothRms(columns * rows);
    for (int row = 0; row < rows; ++row) {
        for (int column = 0; column < columns; ++column) {
            float nearBackground[49], nearRms[49];
            size_t n = 0;
            for (int reach = 1; reach <= 3 && n == 0; reach += 2) {
                for (int y = std::max(0, row - reach); y <= std::min(rows - 1, row + reach); ++y) {
                    for (int x = std::max(0, column - reach); x <= std::min(columns - 1, column + reach); ++x) {
                        if (isValid[y * columns + x]) {
                            nearBackground[n] = blockBackground[y * columns + x];
                            nearRms[n++] = blockRms[y * columns + x];
                        }
                    }
                }
            }
            const int i = row * columns + column;
            const float rms = n ? medianOf(nearRms, n) : medianRms;
            const bool isNoise = isValid[i] && blockRms[i] < 3 * rms;
            smoothRms[i] = isNoise ? blockRms[i] : rms;
            smoothBackground[i] = isNoise ? blockBackground[i] : n ? medianOf(nearBackground, n) : medianBackground;
        }
    }

    for (int y = 0; y < height; ++y) {
        int below, above;
        float v;
        blockWeights(y, blockSize, rows, &below, &above, &v);
        for (int x = 0; x < width; ++x) {
            int left, right;
            float u;
            blockWeights(x, blockSize, columns, &left, &right, &u);
            const auto interpolate = [&](const std::vector<float>& blocks) {
                const float lower = blocks[below * columns + left] * (1 - u) + blocks[below * columns + right] * u;
                const float upper = blocks[above * columns + left] * (1 - u) + blocks[above * columns + right] * u;
                return lower * (1 - v) + upper * v;
            };
            backgroundOut[(size_t)y * width + x] = interpolate(smoothBackground);
            rmsOut[(size_t)y * width + x] = interpolate(smoothRms);
        }
    }
    return 0;
}

/* A Gaussian is amp * exp(-((a * dx + b * dy)^2 + (c * dy)^2) / 2). Any a, b and c give a valid ellipse, so the fit needs no limits. */
struct gaussians2DData {
    const double *x, *y, *values;
    size_t n, componentN;
    /* a, b and c of each component when they are fixed, otherwise NULL */
    const double* fixedShapes;
};

static const double SIGMA_TO_FWHM = 2 * sqrt(2 * log(2.0));

/* The backend's image fitting measures the position angle of fwhm x from the y axis, counterclockwise. */
static void toShape(const double fwhmX, const double fwhmY, const double pa, double* shape) {
    const double angle = pa * M_PI / 180 + M_PI / 2;
    const double u = pow(SIGMA_TO_FWHM / fwhmX, 2), v = pow(SIGMA_TO_FWHM / fwhmY, 2);
    const double xx = u * pow(cos(angle), 2) + v * pow(sin(angle), 2);
    const double xy = (u - v) * sin(angle) * cos(angle);
    const double yy = u * pow(sin(angle), 2) + v * pow(cos(angle), 2);
    shape[0] = sqrt(xx);
    shape[1] = xy / shape[0];
    shape[2] = sqrt(std::max(yy - shape[1] * shape[1], 0.0));
}

/* Gives the major axis as fwhm x, and a position angle from 0 to 180 degrees. */
static void fromShape(const double* shape, double* ellipse) {
    const double xx = shape[0] * shape[0], xy = shape[0] * shape[1], yy = shape[1] * shape[1] + shape[2] * shape[2];
    const double mean = (xx + yy) / 2, difference = hypot((xx - yy) / 2, xy);
    const double determinant = pow(shape[0] * shape[2], 2);
    ellipse[0] = SIGMA_TO_FWHM * sqrt((mean + difference) / determinant);
    ellipse[1] = SIGMA_TO_FWHM / sqrt(mean + difference);
    const double pa = atan2(-2 * xy, yy - xx) / 2 * 180 / M_PI - 90;
    ellipse[2] = pa < 0 ? pa + 180 : pa;
}

int gaussians2DResidual(const gsl_vector* parameters, void* params, gsl_vector* f) {
    const struct gaussians2DData* d = (struct gaussians2DData*)params;
    const size_t stride = d->fixedShapes ? 3 : 6;
    for (size_t i = 0; i < d->n; ++i) {
        double model = 0;
        for (size_t j = 0; j < d->componentN; ++j) {
            const double* p = parameters->data + j * stride;
            const double* shape = d->fixedShapes ? d->fixedShapes + j * 3 : p + 3;
            const double dx = d->x[i] - p[1], dy = d->y[i] - p[2];
            const double s = shape[0] * dx + shape[1] * dy, t = shape[2] * dy;
            model += p[0] * exp(-0.5 * (s * s + t * t));
        }
        gsl_vector_set(f, i, d->values[i] - model);
    }
    return GSL_SUCCESS;
}

int gaussians2DJacobian(const gsl_vector* parameters, void* params, gsl_matrix* J) {
    const struct gaussians2DData* d = (struct gaussians2DData*)params;
    const size_t stride = d->fixedShapes ? 3 : 6;
    for (size_t i = 0; i < d->n; ++i) {
        for (size_t j = 0; j < d->componentN; ++j) {
            const double* p = parameters->data + j * stride;
            const double* shape = d->fixedShapes ? d->fixedShapes + j * 3 : p + 3;
            const double dx = d->x[i] - p[1], dy = d->y[i] - p[2];
            const double s = shape[0] * dx + shape[1] * dy, t = shape[2] * dy;
            const double unit = exp(-0.5 * (s * s + t * t)), value = p[0] * unit;
            gsl_matrix_set(J, i, j * stride, -unit);
            gsl_matrix_set(J, i, j * stride + 1, -value * s * shape[0]);
            gsl_matrix_set(J, i, j * stride + 2, -value * (s * shape[1] + t * shape[2]));
            if (!d->fixedShapes) {
                gsl_matrix_set(J, i, j * stride + 3, value * s * dx);
                gsl_matrix_set(J, i, j * stride + 4, value * s * dy);
                gsl_matrix_set(J, i, j * stride + 5, value * t * dy);
            }
        }
    }
    return GSL_SUCCESS;
}

/* Gives the inverse of J^T J for the parameters of each component, and NaN for those that the data do not constrain. Changes J. */
static void covarianceOf(gsl_matrix* J, const size_t stride, gsl_matrix* covariance, gsl_matrix* V, gsl_vector* singular, gsl_vector* work) {
    const size_t p = J->size2;
    std::vector<double> norms(p);
    for (size_t k = 0; k < p; ++k) {
        gsl_vector_view column = gsl_matrix_column(J, k);
        norms[k] = gsl_blas_dnrm2(&column.vector);
        if (norms[k] > 0) {
            gsl_vector_scale(&column.vector, 1 / norms[k]);
        }
    }
    if (!std::all_of(norms.begin(), norms.end(), [](double norm) { return std::isfinite(norm); }) || gsl_linalg_SV_decomp(J, V, singular, work)) {
        gsl_matrix_set_all(covariance, NAN);
        return;
    }
    const double limit = 1e-10 * gsl_vector_get(singular, 0);
    for (size_t i = 0; i < p; ++i) {
        for (size_t j = i - i % stride; j < i - i % stride + stride; ++j) {
            double sum = 0;
            bool isConstrained = true;
            for (size_t k = 0; k < p; ++k) {
                const double s = gsl_vector_get(singular, k), vi = gsl_matrix_get(V, i, k), vj = gsl_matrix_get(V, j, k);
                if (s > limit) {
                    sum += vi * vj / (s * s);
                } else {
                    isConstrained = isConstrained && std::max(fabs(vi), fabs(vj)) < 1e-6;
                }
            }
            gsl_matrix_set(covariance, i, j, isConstrained ? sum / (norms[i] * norms[j]) : NAN);
        }
    }
}

/* Fits the sum of 2D Gaussians to values at any positions. A component is amp, x, y, fwhm x, fwhm y, pa. Returns the status of GSL, with 0 when the fit converged and GSL_ENOMEM when it does not fit in memory. */
int EMSCRIPTEN_KEEPALIVE fittingGaussians2D(const double* x, const double* y, const double* values, const int n, const double* components, const int componentN, const int areShapesFixed, double* componentsOut, double* errorsOut, double* residualOut) {
    const size_t stride = areShapesFixed ? 3 : 6;
    const size_t p = componentN * stride;
    /* The default handler of GSL aborts the module */
    gsl_error_handler_t* previousHandler = gsl_set_error_handler_off();

    std::vector<double> fixedShapes(componentN * 3);
    gsl_vector* start = gsl_vector_alloc(p);
    for (size_t j = 0; j < componentN; ++j) {
        const double* component = components + j * 6;
        toShape(component[3], component[4], component[5], &fixedShapes[j * 3]);
        for (size_t k = 0; k < stride; ++k) {
            gsl_vector_set(start, j * stride + k, k < 3 ? component[k] : fixedShapes[j * 3 + k - 3]);
        }
    }

    struct gaussians2DData data = {x, y, values, (size_t)n, (size_t)componentN, areShapesFixed ? fixedShapes.data() : NULL};
    gsl_multifit_nlinear_fdf fdf = {};
    fdf.f = gaussians2DResidual;
    fdf.df = gaussians2DJacobian;
    fdf.n = n;
    fdf.p = p;
    fdf.params = &data;
    gsl_multifit_nlinear_parameters fdfParams = gsl_multifit_nlinear_default_parameters();
    gsl_multifit_nlinear_workspace* work = gsl_multifit_nlinear_alloc(gsl_multifit_nlinear_trust, &fdfParams, n, p);
    gsl_matrix* covariance = gsl_matrix_alloc(p, p);
    gsl_matrix* V = gsl_matrix_alloc(p, p);
    gsl_vector* singular = gsl_vector_alloc(p);
    gsl_vector* svdWork = gsl_vector_alloc(p);
    const auto freeCovariance = [&]() {
        gsl_matrix_free(covariance);
        gsl_matrix_free(V);
        gsl_vector_free(singular);
        gsl_vector_free(svdWork);
    };
    if (!work || !covariance || !V || !singular || !svdWork) {
        freeCovariance();
        gsl_multifit_nlinear_free(work);
        gsl_vector_free(start);
        gsl_set_error_handler(previousHandler);
        return GSL_ENOMEM;
    }
    gsl_multifit_nlinear_init(start, &fdf, work);
    int info;
    const int status = gsl_multifit_nlinear_driver(100, 1e-6, 1e-8, 0, NULL, NULL, &info, work);

    /* The fit does not use its Jacobian any more */
    covarianceOf(gsl_multifit_nlinear_jac(work), stride, covariance, V, singular, svdWork);
    const gsl_vector* residual = gsl_multifit_nlinear_residual(work);
    const gsl_vector* result = gsl_multifit_nlinear_position(work);
    double squares = 0;
    for (size_t i = 0; i < n; ++i) {
        residualOut[i] = gsl_vector_get(residual, i);
        squares += residualOut[i] * residualOut[i];
    }
    const double variance = n > p ? squares / (n - p) : NAN;

    for (size_t j = 0; j < componentN; ++j) {
        const size_t first = j * stride;
        double* component = componentsOut + j * 6;
        double* errors = errorsOut + j * 6;
        for (size_t k = 0; k < 3; ++k) {
            component[k] = gsl_vector_get(result, first + k);
            errors[k] = sqrt(variance * gsl_matrix_get(covariance, first + k, first + k));
        }
        /* The amplitude is the value at the center */
        if (std::isnan(errors[1]) || std::isnan(errors[2])) {
            errors[0] = NAN;
        }
        if (areShapesFixed) {
            std::copy(components + j * 6 + 3, components + j * 6 + 6, component + 3);
            std::fill(errors + 3, errors + 6, 0.0);
            continue;
        }
        const double* shape = result->data + first + 3;
        fromShape(shape, component + 3);
        /* How the axes and the angle change with each parameter of the shape gives their errors */
        double changes[3][3];
        for (size_t k = 0; k < 3; ++k) {
            const double delta = 1e-6 * (fabs(shape[0]) + fabs(shape[1]) + fabs(shape[2]));
            double moved[3] = {shape[0], shape[1], shape[2]};
            moved[k] += delta;
            fromShape(moved, changes[k]);
            for (size_t axis = 0; axis < 3; ++axis) {
                double change = changes[k][axis] - component[3 + axis];
                /* The angle repeats after half a turn */
                change -= axis == 2 ? 180 * round(change / 180) : 0;
                changes[k][axis] = change / delta;
            }
        }
        for (size_t axis = 0; axis < 3; ++axis) {
            double sum = 0;
            for (size_t k = 0; k < 3; ++k) {
                for (size_t l = 0; l < 3; ++l) {
                    sum += changes[k][axis] * changes[l][axis] * gsl_matrix_get(covariance, first + 3 + k, first + 3 + l);
                }
            }
            errors[3 + axis] = sqrt(variance * std::max(sum, 0.0));
        }
    }

    freeCovariance();
    gsl_multifit_nlinear_free(work);
    gsl_vector_free(start);
    gsl_set_error_handler(previousHandler);
    return status;
}

/* Fits y = c0 + c1 * x + ... with a weight for each point, or with equal weights when there are none. Gives the variances of the coefficients. */
int EMSCRIPTEN_KEEPALIVE fittingPolynomial(const double* x, const double* y, const double* weights, const int n, const int order, double* coefficientsOut, double* variancesOut, double* residualOut) {
    gsl_error_handler_t* previousHandler = gsl_set_error_handler_off();
    const size_t p = order + 1;
    gsl_matrix* X = gsl_matrix_alloc(n, p);
    gsl_matrix* covariance = gsl_matrix_alloc(p, p);
    gsl_multifit_linear_workspace* work = gsl_multifit_linear_alloc(n, p);
    int status = GSL_ENOMEM;
    if (X && covariance && work) {
        for (int i = 0; i < n; ++i) {
            double power = 1;
            for (size_t k = 0; k < p; ++k, power *= x[i]) {
                gsl_matrix_set(X, i, k, power);
            }
        }
        gsl_vector_const_view values = gsl_vector_const_view_array(y, n);
        gsl_vector_view coefficients = gsl_vector_view_array(coefficientsOut, p);
        gsl_vector_view residual = gsl_vector_view_array(residualOut, n);
        double chisq;
        if (weights) {
            gsl_vector_const_view w = gsl_vector_const_view_array(weights, n);
            status = gsl_multifit_wlinear(X, &w.vector, &values.vector, &coefficients.vector, covariance, &chisq, work);
        } else {
            status = gsl_multifit_linear(X, &values.vector, &coefficients.vector, covariance, &chisq, work);
        }
        if (!status && gsl_multifit_linear_rank(GSL_DBL_EPSILON, work) < p) {
            status = GSL_ESING;
        }
        if (!status) {
            gsl_multifit_linear_residuals(X, &values.vector, &coefficients.vector, &residual.vector);
            for (size_t k = 0; k < p; ++k) {
                variancesOut[k] = gsl_matrix_get(covariance, k, k);
            }
        }
    }
    gsl_multifit_linear_free(work);
    gsl_matrix_free(covariance);
    gsl_matrix_free(X);
    gsl_set_error_handler(previousHandler);
    return status;
}

}
