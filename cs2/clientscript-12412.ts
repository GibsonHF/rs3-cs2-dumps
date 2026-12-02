//
function script12412(int0: number): void {
    if ((int0 == -1 as dbrow)) {
        stack(0);
        return;
    };
    var int1 = DB_GETFIELDCOUNT(int0, 1614128);
    var int2 = -1;
    var int3 = -1;
    int2 = (int2 + 1);
    while ((int2 < int1)) {
        int3 = dbrow_getfield(int0, 1614128, int2);
        if ((script14500(int3) > 0)) {
            stack(1);
            return;
        };
    };
    stack(0);
    return;
}