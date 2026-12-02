//
function script21356(): void {
    var int4 = DB_GETFIELDCOUNT(int1, 1605760);
    var int5 = 0;
    var int6 = DB_GETFIELDCOUNT(int1, 1605776);
    var int7 = 0;
    var int8 = 0;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 12;
    var int19 = -1;
    var string0 = "";
    var string1 = "";
    while ((int5 < int4)) {
        int7 = (int6 + int5);
        [int8, int9, int10, int11, int14, int15, int19, string0, string1] = dbrow_getfield(int1, 1605760, int5);
        int16 = (((int8 * int2) + ((int14 * int2) / 2)) - 6);
        int17 = (((int9 * int2) + ((int15 * int2) / 2)) - 6);
        int12 = (int10 * int2);
        int13 = (int11 * int2);
        if (((int12 > 0) && (int13 > 0))) {
            stack(int3);
            script21332();
            if (BRANCH_EQUALS(0)) {
                if ((CC_FINDBYCATEGORY(int0, int7, 20) == 1)) {
                    CC_SETSIZE(int12, int13, 0, 0);
                    CC_SETPOSITION(int16, int17, 1, 2);
                } else {
                    script15938(int0, int7, 20, int16, int17, 1, 2, int12, int13, 0, 0);
                    CC_SENDTOBACK();
                    script10033(int7, 21, 0, 0, 1, 1, 10, 10, 1, 1, -1);
                    CC_SETCOLOUR(0);
                    CC_SETFILL(1);
                    CC_SETTRANS(153);
                    script17601(int7, 22, 6, 6, 0, 0, 6, 6, 1, 1, 21325, "");
                    CC_GETDYNAMICLAYER();
                    int18 = 12;
                    if ((int19 != -1)) {
                        script7918(int7, 23, 0, 0, 0, 0, 44, 44, 0, 0, 11519);
                        script7918(int7, 24, 11, 11, 0, 0, 22, 22, 0, 0, int19);
                        int18 = 46;
                    };
                    script20481(int7, 25, int18, 8, 0, 0, (int18 + 4), 30, 1, 0, 1897, string0, 15777401, 0, 1);
                    CC_SETTEXTALIGN(0, 1, 15);
                    CC_SETMAXLINES(2);
                    script20481(int7, 26, 12, 42, 0, 0, 18, 60, 1, 0, 2100, string1, 16777215, 1, 0);
                    CC_SETMAXLINES(3);
                };
            } else {
                script15938(int0, int7, 20, int16, int17, 1, 2, int12, int13, 0, 0);
                CC_SENDTOBACK();
                script10033(int7, 21, 0, 0, 1, 1, 10, 10, 1, 1, -1);
                CC_SETCOLOUR(0);
                CC_SETFILL(1);
                CC_SETTRANS(153);
                script17601(int7, 22, 6, 6, 0, 0, 6, 6, 1, 1, 21325, "");
                CC_GETDYNAMICLAYER();
                int18 = 12;
                if ((int19 != -1)) {
                    script7918(int7, 23, 0, 0, 0, 0, 44, 44, 0, 0, 11519);
                    script7918(int7, 24, 11, 11, 0, 0, 22, 22, 0, 0, int19);
                    int18 = 46;
                };
                script20481(int7, 25, int18, 8, 0, 0, (int18 + 4), 30, 1, 0, 1897, string0, 15777401, 0, 1);
                CC_SETTEXTALIGN(0, 1, 15);
                CC_SETMAXLINES(2);
                script20481(int7, 26, 12, 42, 0, 0, 18, 60, 1, 0, 2100, string1, 16777215, 1, 0);
                CC_SETMAXLINES(3);
            };
        };
        int5 = (int5 + 1);
    };
    return;
}