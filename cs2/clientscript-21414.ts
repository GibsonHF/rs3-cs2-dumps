//
function script21414(): void {
    var int5 = comp(870, 6);  // trh56_dragon_pendant_metalic_abilities:ability_name1
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    if ((CC_FINDBYCATEGORY(int5, 0, int1) == 1)) {
        int6 = MAX(0, (CC_GETSCROLLHEIGHT() - CC_GETHEIGHT()));
    };
    if ((CC_FINDBYCATEGORY(int5, 0, int2) == 1)) {
        int7 = CC_GETHEIGHT();
    };
    if ((CC_FINDBYCATEGORY(int5, 0, int3) == 1)) {
        int8 = CC_GETHEIGHT();
    };
    int9 = (int7 - int8);
    if (((int9 <= 0) || (int6 <= 0))) {
        return;
    };
    if ((int4 == 1)) {
        var int0 = (int0 - (int8 / 2));
    };
    stack(int1);
    stack(int2);
    stack(int3);
    stack(((script12377(int0, 0, int9) * int6) / int9));
    script21415();
    return;
}