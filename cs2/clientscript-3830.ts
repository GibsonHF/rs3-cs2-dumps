//
function script3830(): void {
    if (((int0 == -1 as dbrow) || (int1 >= DB_GETFIELDCOUNT(int0, 1609872)))) {
        stack(-1);
        return;
    };
    stack(dbrow_getfield(int0, 1609876, int1));
    return;
}