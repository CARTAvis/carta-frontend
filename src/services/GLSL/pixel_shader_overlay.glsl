precision highp float;

uniform float uCanvasSpaceLineWidth;
uniform float uFeatherWidth;
uniform bool uIntensityPlot;

in vec4 v_colour;
in vec2 v_location;
in float v_length;

out vec4 outColor;

void main() {
    float W = max(0.0, uIntensityPlot ? v_length : uCanvasSpaceLineWidth);
    float L = max(0.0, v_length);
    float F = uFeatherWidth;
    // The quad reaches +-0.5 * (W + F) and +-0.5 * (L + F) (see vertex_shader_overlay.glsl), so each edge fades
    // over [-0.5 * F, 0.5 * F] around the set width and length. Subtracting both edges keeps the integrated
    // coverage equal to W * L even when W or L is smaller than F (for example 0.5 px lines or short vectors),
    // and matches 1.0 - smoothstep(0.5 * (W - F), 0.5 * (W + F), abs(v)) whenever W >= F and L >= F.
    float alphaX = smoothstep(-0.5 * (W + F), -0.5 * (W - F), v_location.x) - smoothstep(0.5 * (W - F), 0.5 * (W + F), v_location.x);
    float alphaY = smoothstep(-0.5 * (L + F), -0.5 * (L - F), v_location.y) - smoothstep(0.5 * (L - F), 0.5 * (L + F), v_location.y);
    float alpha = clamp(v_colour.a, 0.0, 1.0) * alphaX * alphaY;
    // The WebGL canvas is premultiplied, and so is the 2D canvas that it is copied into
    outColor = vec4(v_colour.rgb * alpha, alpha);
}
