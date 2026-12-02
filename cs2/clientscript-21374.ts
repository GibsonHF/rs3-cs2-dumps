//
function script21374(): void {
    script3811();
    var int3 = [];
    var int4 = script7231(dbrow_getfield(int0, 1605632, 0), int0);
    stack(int3);
    stack(int0);
    stack(int4);
    stack(-1);
    script10091(int1);
    var int5 = [];
    var int6 = script6428(int5, 2);
    var int7 = 20490;
    var int8 = 20489;
    var int9 = dbrow_getfield(int0, 1605729, 0);
    var int10 = dbrow_getfield(int0, 1605730, 0);
    if ((int6 == 0)) {
        int8 = 20492;
        int7 = 21687;
        int9 = dbrow_getfield(int0, 1605732, 0);
        int10 = dbrow_getfield(int0, 1605733, 0);
    };
    if (((int2 == 1) && (int6 == 1))) {
        int8 = 20491;
        int9 = dbrow_getfield(int0, 1605731, 0);
    };
    if ((CC_FINDBYCATEGORY(comp(870, 37), int1, 8) == 1)) {
        CC_SETGRAPHIC(int8);
        stack(int1);
        stack(7847);
        stack(int6);
        stack(int8);
        stack(int7);
        stack(int9);
        stack(int10);
        script21366();
    };
    if ((CC_FINDBYCATEGORY(comp(870, 37), int1, 18) == 1)) {
        CC_SETGRAPHIC(int9);
        stack(int1);
        stack(7847);
        stack(int6);
        stack(int8);
        stack(int7);
        stack(int9);
        stack(int10);
        script21366();
    };
    if ((CC_FINDBYCATEGORY(comp(870, 37), int1, 14) == 1)) {
        stack(int1);
        stack(7847);
        stack(int6);
        stack(int8);
        stack(int7);
        stack(int9);
        stack(int10);
        script21366();
    };
    if ((CC_FINDBYCATEGORY(comp(870, 37), int1, 19) == 1)) {
        stack(int1);
        stack(7847);
        stack(int6);
        stack(int8);
        stack(int7);
        stack(int9);
        stack(int10);
        script21366();
    };
    return;
}