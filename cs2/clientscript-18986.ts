//
function script18986(): string {
    if ((int0 <= 0)) {
        return 0;
    };
    script3811();
    var int1 = [];
    var int2 = dbrow_getfield(int1, 1601568, (int0 - 1));
    if ((int2 == -1)) {
        return 0;
    };
    if ((WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int2, 1605664, 0)) == 1)) {
        return 1;
    };
    return 0;
}