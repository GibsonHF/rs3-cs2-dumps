//
function script10091(int0: number): void {
    if ((((int1 == -1 as dbrow) || (int4 < 0)) || (int4 >= DB_GETFIELDCOUNT(int1, 1605776)))) {
        stack(0);
        return;
    };
    var int5 = 0;
    var int6 = 0;
    var int7 = -1;
    [int5, int6, int6, int6, int6, int6, int6, int7] = dbrow_getfield(int1, 1605776, int4);
    if ((int3 < 0)) {
        var int3 = script17431(int1, 2);
    };
    stack(int0);
    stack(int1);
    stack(int2);
    stack(int3);
    stack(int4);
    stack(script9296(int5, int7));
    return;
}