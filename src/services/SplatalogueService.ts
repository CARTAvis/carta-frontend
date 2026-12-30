import axios, {type AxiosInstance} from "axios";
import {CARTA} from "carta-protobuf";

import {SpectralLineHeaders} from "enums";

export interface SpectralLineResponse {
    headers: CARTA.CatalogHeader.$Properties[];
    spectralLineData: {[key: string]: CARTA.ColumnData.$Properties};
    dataSize: number;
}

export class SplatalogueService {
    private static baseUrl = "https://splatalogue.online/splata-slap/advanceded/false/";
    /** How long a query waits for Splatalogue, in milliseconds */
    static readonly QUERY_TIMEOUT_MS = 60000;
    private readonly axiosInstance: AxiosInstance;

    private static splatalogueHeaderTypeMap = new Map<SpectralLineHeaders, CARTA.ColumnType>([
        [SpectralLineHeaders.Species, CARTA.ColumnType.String],
        [SpectralLineHeaders.ChemicalName, CARTA.ColumnType.String],
        [SpectralLineHeaders.ShiftedFrequency, CARTA.ColumnType.Double],
        [SpectralLineHeaders.RestFrequency, CARTA.ColumnType.Double],
        [SpectralLineHeaders.RestFrequencyErr, CARTA.ColumnType.Double],
        [SpectralLineHeaders.MeasuredFrequency, CARTA.ColumnType.Double],
        [SpectralLineHeaders.MeasuredFrequencyErr, CARTA.ColumnType.Double],
        [SpectralLineHeaders.ResolvedQN, CARTA.ColumnType.String],
        [SpectralLineHeaders.UnresolvedQN, CARTA.ColumnType.String],
        [SpectralLineHeaders.IntensityCDMS, CARTA.ColumnType.Double],
        [SpectralLineHeaders.IntensitySijm2, CARTA.ColumnType.Double],
        [SpectralLineHeaders.IntensitySij, CARTA.ColumnType.Double],
        [SpectralLineHeaders.IntensityAij, CARTA.ColumnType.Double],
        [SpectralLineHeaders.IntensityLovas, CARTA.ColumnType.Double],
        [SpectralLineHeaders.EnergyLowerCM, CARTA.ColumnType.Double],
        [SpectralLineHeaders.EnergyLowerK, CARTA.ColumnType.Double],
        [SpectralLineHeaders.EnergyUpperCM, CARTA.ColumnType.Double],
        [SpectralLineHeaders.EnergyUpperK, CARTA.ColumnType.Double],
        [SpectralLineHeaders.LineList, CARTA.ColumnType.String]
    ]);

    private static splatalogueHeaderStringMap = new Map<SpectralLineHeaders, string>([
        [SpectralLineHeaders.Species, "name"],
        [SpectralLineHeaders.ChemicalName, "chemical_name"],
        [SpectralLineHeaders.ShiftedFrequency, "orderedFreq"],
        [SpectralLineHeaders.RestFrequency, "orderedFreq"],
        [SpectralLineHeaders.RestFrequencyErr, "orderedFreq"],
        [SpectralLineHeaders.MeasuredFrequency, "measFreq"],
        [SpectralLineHeaders.MeasuredFrequencyErr, "measFreq"],
        [SpectralLineHeaders.ResolvedQN, "resolved_QNs"],
        [SpectralLineHeaders.UnresolvedQN, "unres_quantum_numbers"],
        [SpectralLineHeaders.IntensityCDMS, "intintensity"],
        [SpectralLineHeaders.IntensitySijm2, "sijmu2"],
        [SpectralLineHeaders.IntensitySij, "sij"],
        [SpectralLineHeaders.IntensityAij, "aij"],
        [SpectralLineHeaders.IntensityLovas, "LovasASTIntensity"],
        [SpectralLineHeaders.EnergyLowerCM, "lower_state_energy"],
        [SpectralLineHeaders.EnergyLowerK, "lower_state_energy_K"],
        [SpectralLineHeaders.EnergyUpperCM, "upper_state_energy"],
        [SpectralLineHeaders.EnergyUpperK, "upper_state_energy_K"],
        [SpectralLineHeaders.LineList, "linelist"]
    ]);

    private static staticInstance: SplatalogueService;

    public static get Instance() {
        if (!SplatalogueService.staticInstance) {
            SplatalogueService.staticInstance = new SplatalogueService();
        }
        return SplatalogueService.staticInstance;
    }

    private constructor() {
        this.axiosInstance = axios.create({baseURL: SplatalogueService.baseUrl});
    }

    /**
     * Queries the lines from `freqMin` to `freqMax`, in MHz.
     *
     * @param signal - aborts the request.
     */
    query = async (freqMin: number, freqMax: number, intensityLimit?: number, signal?: AbortSignal): Promise<SpectralLineResponse> => {
        const params = SplatalogueService.getParams(freqMin, freqMax, intensityLimit);
        const timeout = SplatalogueService.QUERY_TIMEOUT_MS;
        try {
            const response = await this.axiosInstance.post("", {body: JSON.stringify(params)}, {signal, timeout, transitional: {clarifyTimeoutError: true}});
            return SplatalogueService.convertTable(response?.data);
        } catch (error) {
            // The code of `AxiosError.ETIMEDOUT`
            if ((error as {code?: string})?.code === "ETIMEDOUT") {
                throw new Error(`Splatalogue did not respond within ${timeout / 1000} seconds. It may be unavailable. Try again later.`);
            }
            throw error;
        }
    };

    private static convertTable = (data: object[]) => {
        if (!data) {
            throw new Error("invalid data received from Splatalogue");
        }

        // remove data with invalid species id and invalid species name
        // this will remove data which only stores the query string
        data = data.filter(line => line && (line["species_id"] !== null || line["name"]));

        const numDataRows = data.length;
        const responseData: SpectralLineResponse = {
            headers: new Array<CARTA.CatalogHeader.$Properties>(),
            spectralLineData: {},
            dataSize: numDataRows
        };

        let columnIndex = 0;
        SplatalogueService.splatalogueHeaderTypeMap.forEach((value, key) => {
            const header: CARTA.CatalogHeader.$Properties = {
                dataType: value,
                name: key,
                columnIndex: columnIndex
            };
            responseData.headers.push(header);
            responseData.spectralLineData[columnIndex] = {
                dataType: CARTA.ColumnType.String,
                stringData: new Array<string>(numDataRows)
            };
            columnIndex++;
        });

        for (let i = 0; i < numDataRows; i++) {
            const line = data[i];

            let j = 0;
            SplatalogueService.splatalogueHeaderStringMap.forEach((value, key) => {
                let entry = line[value]?.toString() ?? "";
                const column = responseData.spectralLineData[j];

                if (key === SpectralLineHeaders.Species || key === SpectralLineHeaders.ChemicalName || key === SpectralLineHeaders.ResolvedQN || key === SpectralLineHeaders.UnresolvedQN) {
                    // convert html entities to string, and remove html tags
                    const dom = new DOMParser().parseFromString(entry, "text/html");
                    entry = dom.documentElement.textContent;
                } else if (key === SpectralLineHeaders.RestFrequencyErr || key === SpectralLineHeaders.MeasuredFrequencyErr) {
                    entry = entry?.match(/\((.*?)\)/)?.[1] ?? ""; // match the string between the first "(" and ")"
                } else if (key === SpectralLineHeaders.ShiftedFrequency || key === SpectralLineHeaders.RestFrequency || key === SpectralLineHeaders.MeasuredFrequency) {
                    entry = entry?.match(/^(^[\d.]+)/)?.[1] ?? ""; // match the string before the first char that is not a number or "."
                }

                if (column.stringData !== null && column.stringData !== undefined) {
                    column.stringData[i] = entry;
                }
                j++;
            });
        }

        return responseData;
    };

    private static getParams = (freqMin: number, freqMax: number, intensityLimit?: number): object => {
        if (freqMin > freqMax) {
            [freqMin, freqMax] = [freqMax, freqMin];
        }
        const freqFrom = new Array(20).fill("");
        freqFrom[0] = freqMin.toString();
        const freqTo = new Array(20).fill("");
        freqTo[0] = freqMax.toString();
        const unit = "MHz";

        const isIntensityLimitEnabled = Number.isFinite(intensityLimit);
        // use 0.000001 instead of 0 to avoid issues from the catalog itself
        const limit = isIntensityLimitEnabled ? (intensityLimit === 0 ? 0.000001 : intensityLimit) : 0;

        return {
            searchSpecies: "",
            speciesSelectBox: [""],
            dataVersion: "v3.0",
            userInputFrequenciesFrom: freqFrom,
            userInputFrequenciesTo: freqTo,
            userInputFrequenciesUnit: unit,
            frequencyRedshift: 0,
            energyFrom: 0,
            energyTo: 0,
            energyRangeType: "el_cm-1",
            lineIntensity: isIntensityLimitEnabled ? "CDMS/JPL (log)" : "None",
            lineIntensityLowerLimit: limit,
            excludeAtmosSpecies: false,
            excludePotentialInterstellarSpecies: false,
            excludeProbableInterstellarSpecies: false,
            excludeKnownASTSpecies: false,
            showOnlyAstronomicallyObservedTransitions: false,
            showOnlyNRAORecommendedFrequencies: false,
            lineListDisplayJPL: true,
            lineListDisplayCDMS: true,
            lineListDisplayLovasNIST: !isIntensityLimitEnabled,
            lineListDisplaySLAIM: !isIntensityLimitEnabled,
            lineListDisplayToyaMA: !isIntensityLimitEnabled,
            lineListDisplayOSU: !isIntensityLimitEnabled,
            lineListDisplayRecombination: !isIntensityLimitEnabled,
            lineListDisplayTopModel: !isIntensityLimitEnabled,
            lineListDisplayRFI: !isIntensityLimitEnabled,
            lineStrengthDisplayCDMSJPL: true,
            lineStrengthDisplaySijMu2: true,
            lineStrengthDisplaySij: true,
            lineStrengthDisplayAij: true,
            lineStrengthDisplayLovasAST: true,
            energyLevelOne: true,
            energyLevelTwo: false,
            energyLevelThree: false,
            energyLevelFour: false,
            displayObservedTransitions: false,
            displayG358MaserTransitions: false,
            displayObservationReference: false,
            displayObservationSource: false,
            displayTelescopeLovasNIST: false,
            frequencyErrorLimit: false,
            displayHFSIntensity: false,
            displayUnresolvedQuantumNumbers: true,
            displayUpperStateDegeneracy: false,
            displayMoleculeTag: false,
            displayQuantumNumberCode: false,
            displayLabRef: false,
            displayOrderedFrequencyOnly: false,
            displayNRAORecommendedFrequencies: false,
            displayUniqueSpeciesTag: false,
            displayUniqueLineIDNumber: false,
            exportType: "current",
            exportDelimiter: "tab",
            exportLimit: "allRecords",
            exportStart: 1,
            exportStop: 250
        };
    };
}
