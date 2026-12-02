//
function script19650(): void {
    if ((int0 == -1)) {
        stack(0);
        return;
    };
    var int1 = dbrow_getfield(int0, 1613824, 0);
    if ((script19649(13, int1) == 1)) {
        stack(1);
        return;
    };
    stack(int0);
    script19645();
    var int2 = [];
    if (((int2 != -1) && (script19649(12, dbrow_getfield(int2, 1609728, 0)) == 1))) {
        stack(1);
        return;
    };
    stack(0);
    return;
}