//
function script19645(): void {
    var int1 = dbrow_getfield(int0, 1613952, 0);
    if (((int1 != -1 as dbrow) && (DB_GETROWTABLE(int1) == 393))) {
        stack(int1);
        return;
    };
    stack(-1);
    return;
}