precision highp float;

uniform float uCanvasSpaceLineWidth;
uniform float uFeatherWidth;
uniform bool uIntensityPlot;

in vec4 v_colour;
in vec2 v_location;
in float v_length;

out vec4 outColor;

void main() {
    float W = uIntensityPlot ? v_length : uCanvasSpaceLineWidth;
    float L = v_length;
    float F = uFeatherWidth;
    float x = abs(v_location.x);
    float y = abs(v_location.y);
    // The quad reaches 0.5 * (W + F) and 0.5 * (L + F) (see vertex_shader_overlay.glsl), so the edge fades over
    // [-0.5 * F, 0.5 * F] around the set width and length. A pixel on the edge itself gets half the alpha.
    float alphaX = 1.0 - smoothstep(0.5 * (W - F), 0.5 * (W + F), x);
    float alphaY = 1.0 - smoothstep(0.5 * (L - F), 0.5 * (L + F), y);
    float alpha = v_colour.a * alphaX * alphaY;
    // The WebGL canvas is premultiplied, and so is the 2D canvas that it is copied into
    outColor = vec4(v_colour.rgb * alpha, alpha);
}
