//
function script7242(int0: number): number {
    if ((int0 == -1 as dbrow)) {
        return 0;
    };
    var int1 = DB_GETFIELDCOUNT(int0, 1601568);
    var int2 = script7272(int0);
    if (((int2 >= 1) && (int2 <= int1))) {
        return (int2 - 1);
    };
    int2 = MAX(0, (int1 - 1));
    var int3 = 0;
    var int4 = -1;
    while ((int3 < int1)) {
        int4 = dbrow_getfield(int0, 1601568, int3);
        if ((int4 == -1)) {
            int2 = MAX(0, (int3 - 1));
            int3 = int1;
        } else if (((WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int4, 1605664, 0)) == 1) || (script17431(int4, 0) >= 100))) {
            int3 = (int3 + 1);
        } else {
            int2 = int3;
            int3 = int1;
        };
    };
    stack(int0);
    stack(script7292((int2 + 1)));
    return int2;
}