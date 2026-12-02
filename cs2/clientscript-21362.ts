//
function script21362(): void {
    var int0 = comp(870, 37);
    script3811();
    var int1 = [];
    var int2 = dbrow_getfield(int1, 1601568, 0);
    var int3 = 0;
    var int4 = DB_GETFIELDCOUNT(int2, 1605776);
    while ((int3 < int4)) {
        if ((CC_FINDBYCATEGORY(int0, int3, 0) == 1)) {
            if ((CC_FINDBYCATEGORY(int0, int3, 17) == 0)) {
                script7918(int3, 17, 0, 0, 1, 1, 13108, 13108, 2, 2, -1);
            };
            stack(0);
            script21334();
            CC_SETHIDE(false);
        };
        int3 = (int3 + 1);
    };
    stack(21363);
    stack((CLIENTCLOCK() + 2));
    stack(1);
    IF_SETONTIMER("ii", 57016336);
    return;
}