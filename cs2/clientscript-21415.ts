//
function script21415(): void {
    var int4 = comp(870, 6);  // trh56_dragon_pendant_metalic_abilities:ability_name1
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    if ((CC_FINDBYCATEGORY(int4, 0, int0) == 1)) {
        int5 = MAX(0, (CC_GETSCROLLHEIGHT() - CC_GETHEIGHT()));
        var int3 = script12377(int3, 0, int5);
        CC_SETSCROLLPOS(0, int3);
    };
    if ((((int5 <= 0) || (int1 < 0)) || (int2 < 0))) {
        return;
    };
    if ((CC_FINDBYCATEGORY(int4, 0, int1) == 1)) {
        int6 = CC_GETHEIGHT();
    };
    if ((CC_FINDBYCATEGORY(int4, 0, int2) == 1)) {
        int7 = ((int3 * MAX(0, (int6 - CC_GETHEIGHT()))) / int5);
        CC_SETPOSITION(0, int7, 0, 0);
    };
    return;
}