//
function script18985(int0: number): number {
    script3811();
    var int1 = [];
    if (((int0 < 0) || (DB_GETFIELDCOUNT(int1, 1601568) >= int0))) {
        return 0;
    };
    var int2 = dbrow_getfield(int1, 1601568, int0);
    if ((int2 == -1)) {
        return 0;
    };
    return script17431(int2, 2);
}