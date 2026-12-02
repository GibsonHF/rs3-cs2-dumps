//
function script3824(int0: number): void {
    var int1 = GETBIT_RANGE(int0, 10, 22);
    var int2 = GETBIT_RANGE(int0, 0, 9);
    var int3 = script473(int1);
    if ((int3 == -1)) {
        stack(-1);
        return;
    };
    if ((int2 >= DB_GETFIELDCOUNT(int3, 1601568))) {
        stack(-1);
        return;
    };
    stack(dbrow_getfield(int3, 1601568, int2));
    return;
}