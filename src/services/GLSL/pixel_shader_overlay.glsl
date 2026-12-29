precision highp float;

uniform float uCanvasSpaceLineWidth;
uniform float uFeatherWidth;
uniform bool uIntensityPlot;

in vec4 v_colour;
in vec2 v_location;
in float v_length;

out vec4 outColor;

void main() {
    float W = uCanvasSpaceLineWidth;
    float L = v_length;
    float F = uFeatherWidth;
    float alpha = 1.0;
    // The blocks of an intensity plot touch each other, so only lines fade out. The fade ends at the edge of the quad.
    if (!uIntensityPlot) {
        float x = abs(v_location.x);
        float y = abs(v_location.y);
        alpha = (1.0 - smoothstep(0.5 * (W - F), 0.5 * (W + F), x)) * (1.0 - smoothstep(0.5 * (L - F), 0.5 * (L + F), y));
    }

    // The canvas takes colors that are multiplied with alpha.
    float outAlpha = v_colour.a * alpha;
    outColor = vec4(v_colour.rgb * outAlpha, outAlpha);
}
