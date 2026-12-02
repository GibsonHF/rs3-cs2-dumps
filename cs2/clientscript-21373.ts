//
function script21373(): void {
    script3811();
    var int4 = [];
    var int5 = -1;
    var int6 = 0;
    stack(int4);
    script3816(int0);
    [int5, int6] = [];
    var int7 = 0;
    var int8 = DB_GETFIELDCOUNT(int5, 1605776);
    if ((int1 < 0)) {
        var int1 = script17431(int5, 2);
    };
    var int9 = 0;
    var int10 = 0;
    var int11 = -1;
    if ((int3 < int8)) {
        [int9, int10, int10, int10, int10, int10, int10, int11] = dbrow_getfield(int5, 1605776, int3);
        if ((int11 == 7847)) {
            stack(int5);
            stack(int3);
            stack(0);
            script21374();
        } else if ((CC_FINDBYCATEGORY(comp(870, 37), int3, 7) == 1)) {
            stack(int3);
            stack(int9);
            stack(int11);
            stack(int2);
            stack(int4);
            stack(int5);
            stack(int6);
            stack(int1);
            script10091(int3);
            script21375();
        };
    };
    if ((int2 < int8)) {
        [int9, int10, int10, int10, int10, int10, int10, int11] = dbrow_getfield(int5, 1605776, int2);
        if ((int11 == 7847)) {
            stack(int5);
            stack(int2);
            stack(1);
            script21374();
        } else if ((CC_FINDBYCATEGORY(comp(870, 37), int2, 7) == 1)) {
            stack(int2);
            stack(int9);
            stack(int11);
            stack(int2);
            stack(int4);
            stack(int5);
            stack(int6);
            stack(int1);
            script10091(int2);
            script21375();
        };
    };
    return;
}