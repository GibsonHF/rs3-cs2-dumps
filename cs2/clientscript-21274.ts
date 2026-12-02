//
function script21274(): void {
    stack(int0);
    script21273();
    var int2 = [];
    if ((((int2 < 0) || (int1 < 0)) || (int1 > 4))) {
        stack(0);
        return;
    };
    var int3 = enum_getvalue(0, 209, 6279, ((int2 * 5) + int1));
    if ((int3 == -1)) {
        stack(0);
        return;
    };
    stack(WORLDMAP_GETDISPLAYCOORD(int3));
    return;
}