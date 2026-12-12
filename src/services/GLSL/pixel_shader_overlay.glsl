precision highp float;

uniform float uCanvasSpaceLineWidth;
uniform float uFeatherWidth;
uniform bool uIntensityPlot;

in vec4 v_colour;
in vec2 v_location;
in float v_length;

out vec4 outColor;

void main() {
    vec2 size = max(vec2(uIntensityPlot ? v_length : uCanvasSpaceLineWidth, v_length), vec2(0.0));
    // Intersect the feather-width sampling interval with the vector on each axis.
    // A vector narrower than the interval can cover at most its own width.
    vec2 overlap = clamp(0.5 * (size + uFeatherWidth) - abs(v_location), vec2(0.0), min(size, vec2(uFeatherWidth)));
    vec2 coverage = overlap / uFeatherWidth;
    float alpha = clamp(v_colour.a, 0.0, 1.0) * coverage.x * coverage.y;
    // The WebGL canvas is premultiplied, and so is the 2D canvas that it is copied into
    outColor = vec4(v_colour.rgb * alpha, alpha);
}
