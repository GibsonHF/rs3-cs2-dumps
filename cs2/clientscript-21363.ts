//
function script21363(): void {
    if ((CLIENTCLOCK() < int0)) {
        return;
    };
    var int2 = comp(870, 37);
    script3811();
    var int3 = [];
    var int4 = dbrow_getfield(int3, 1601568, 0);
    var int5 = 0;
    var int6 = DB_GETFIELDCOUNT(int4, 1605776);
    while ((int5 < int6)) {
        if (((CC_FINDBYCATEGORY(int2, int5, 0) == 1) && (CC_FINDBYCATEGORY(int2, int5, 17) == 1))) {
            if ((int1 < 9)) {
                stack(int1);
                script21334();
            } else {
                CC_SETHIDE(true);
            };
        };
        int5 = (int5 + 1);
    };
    if ((int1 < 8)) {
        stack(21363);
        stack((CLIENTCLOCK() + 2));
        stack((int1 + 1));
        IF_SETONTIMER("ii", 57016336);
    } else if ((int1 == 8)) {
        stack(21363);
        stack((CLIENTCLOCK() + 2));
        stack(9);
        IF_SETONTIMER("ii", 57016336);
    } else {
        IF_SETONTIMER(callback(), comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    };
    return;
}