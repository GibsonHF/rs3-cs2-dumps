//
function script8035(int0: number, int1: number): number {
    if (((int0 < 0) || (int0 >= DB_GETFIELDCOUNT(1307 as dbrow, 127008)))) {
        return 0;
    };
    var int2 = dbrow_getfield(1307 as dbrow, 127008, int0);
    if ((struct_getparam(int2, 2557) <= 0)) {
        return 0;
    };
    return script8036(int2, int1);
}