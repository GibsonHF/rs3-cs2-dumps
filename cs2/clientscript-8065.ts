//
function script8065(int0: number, int1: number): [number, number] {
    if ((script8292(int0, int1) == 1)) {
        return [-1, -1];
    };
    if ((script8292(int0, -1) == 1)) {
        stack(int0);
        script21759();
        return [struct_getparam(3509), ((4 * int1) - 1)];
    };
    return script8069(int0);
}