precision highp float;

in vec4 v_colour;

out vec4 outColor;

void main() {
    // The canvas smooths the edges itself, and takes colors that are multiplied with alpha.
    outColor = vec4(v_colour.rgb * v_colour.a, v_colour.a);
}
