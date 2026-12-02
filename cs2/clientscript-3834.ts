//
function script3834(): void {
    script3824(int0);
    var int2 = [];
    if (((int2 == -1) || (int1 > DB_GETFIELDCOUNT(int2, 1605776)))) {
        stack(-1);
        return;
    };
    stack(dbrow_getfield(int2, 1605784, int1));
    return;
}