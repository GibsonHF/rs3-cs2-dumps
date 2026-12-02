//
function script21354(): void {
    var int3 = IF_GETWIDTH(IF_GETPARENTLAYER(int0));
    var int4 = IF_GETHEIGHT(IF_GETPARENTLAYER(int0));
    var int5 = 0;
    var int6 = 0;
    [int5, int6] = dbrow_getfield(int1, 1605744, 0);
    var int7 = (int3 / int5);
    var int8 = (int4 / int6);
    var int9 = script12377(MIN(int7, int8), 80, 254);
    if ((MODULO(int9, 2) == 1)) {
        int9 = (int9 + 1);
    };
    stack(int2);
    script21332();
    if (BRANCH_EQUALS(1)) {
        varbitclient_14908 = int9;
    } else {
        int9 = varbitclient_14908;
    };
    script3811();
    var int10 = [];
    var int11 = varbitclient_14888;
    var int12 = script17431(int1, 2);
    var int13 = 0;
    var int14 = DB_GETFIELDCOUNT(int1, 1605776);
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    var int21 = 0;
    var int22 = 0;
    var int23 = -1;
    var int24 = -1;
    var int25 = -1;
    var int26 = -1;
    var int27 = 0;
    var int28 = -1;
    var int29 = 0;
    var int30 = 0;
    var int31 = int9;
    var int32 = int9;
    stack(varbitclient_14890);
    stack(0);
    script21458();
    var int33 = [];
    var int34 = 0;
    stack(int2);
    script21333();
    var int35 = [];
    var int36 = 0;
    IF_SETTEXT(`Tier ${inttostring((int11 + 1), 10)}: ${dbrow_getfield(int1, 1605648, 0)}`, comp(870, 15));  // trh56_dragon_pendant_metalic_abilities:ability_desc3
    stack(int0);
    stack(int1);
    stack(int9);
    stack(int2);
    script21356();
    while ((int13 < int14)) {
        [int15, int16, int17, int18, int19, int20, int21, int23] = dbrow_getfield(int1, 1605776, int13);
        int24 = dbrow_getfield(int23, 1614144, 0);
        int27 = dbrow_getfield(int23, 1614192, 0);
        int26 = dbrow_getfield(int23, 1613984, 0);
        stack(int23);
        script19645();
        int25 = [];
        stack(int10);
        stack(int1);
        stack(int11);
        stack(int12);
        stack(int13);
        int22 = script9296(int15, int23);
        if ((int22 != 0)) {
            if ((((varbitclient_14890 == 255) && (int16 == 0)) && (int17 == 0))) {
                stack(int13);
                stack(0);
                script21458();
                int33 = [];
            };
            stack(int2);
            script21332();
            if (BRANCH_EQUALS(0)) {
                if ((CC_FINDBYCATEGORY(int0, int13, 0) == 1)) {
                    CC_SETSIZE(int31, int32, 0, 0);
                    CC_SETPOSITION((int16 * int9), (int17 * int9), 1, 2);
                    if ((CC_FINDBYCATEGORY(int0, int13, 1) == 1)) {
                        CC_SETSIZE(int9, int9, 0, 0);
                    };
                    if (((CC_FINDBYCATEGORY(int0, int13, 8) == 1) && (CC_GETINVOBJECT() != -1))) {
                        int36 = SCALE(int9, 16384, 6554);
                        CC_SETSIZE(int36, SCALE(int36, 36, 32), 0, 0);
                        CC_SETPOSITION(2, 0, 1, 1);
                    };
                    if ((CC_FINDBYCATEGORY(int0, int13, 11) == 1)) {
                        if ((int25 != -1)) {
                            stack(int0);
                            stack(int13);
                            stack(int23);
                            stack(int25);
                            stack(int9);
                            stack(0);
                            script21360();
                        } else if (((((int24 != -1) || (int27 > 0)) || (int22 == 1)) || (int22 == 3))) {
                            CC_SETHIDE(true);
                            stack(int0);
                            stack(int13);
                            stack(0);
                            script21355();
                        } else if ((int9 <= 120)) {
                            CC_SETHIDE(true);
                            stack(int0);
                            stack(int13);
                            stack(0);
                            script21355();
                        } else {
                            CC_SETHIDE(false);
                            stack(int0);
                            stack(int13);
                            stack(1);
                            script21355();
                        };
                    };
                    if (((int26 != -1) && (CC_FINDBYCATEGORY(int0, int13, 16) == 1))) {
                        script16926(16357, 1, 22, 11);
                    };
                } else {
                    script15938(int0, int13, 0, (int16 * int9), (int17 * int9), 1, 2, int31, int32, 0, 0);
                    script15937(int13, 1, 0, 0, 1, 2, int9, int9, 0, 0);
                    stack(int1);
                    stack(int11);
                    stack(int23);
                    stack(int22);
                    stack(int18);
                    stack(int19);
                    stack(int20);
                    stack(int21);
                    stack(int13);
                    script21368();
                    CC_GETDYNAMICLAYER();
                    stack(int1);
                    stack(int11);
                    stack(int15);
                    stack(MAX(MAX(MAX(int18, int19), int20), int21));
                    stack(int23);
                    stack(int13);
                    stack(varbitclient_14890);
                    stack(int22);
                    stack(int9);
                    script21357();
                };
            } else {
                script15938(int0, int13, 0, (int16 * int9), (int17 * int9), 1, 2, int31, int32, 0, 0);
                script15937(int13, 1, 0, 0, 1, 2, int9, int9, 0, 0);
                stack(int1);
                stack(int11);
                stack(int23);
                stack(int22);
                stack(int18);
                stack(int19);
                stack(int20);
                stack(int21);
                stack(int13);
                script21368();
                CC_GETDYNAMICLAYER();
                stack(int1);
                stack(int11);
                stack(int15);
                stack(MAX(MAX(MAX(int18, int19), int20), int21));
                stack(int23);
                stack(int13);
                stack(varbitclient_14890);
                stack(int22);
                stack(int9);
                script21357();
            };
        };
        int13 = (int13 + 1);
    };
    var int37 = MAX(IF_GETWIDTH(comp(870, 16)), (MAX(int5, 3) * int9));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int38 = MAX(IF_GETHEIGHT(comp(870, 16)), ((int6 + 1) * int9));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    stack(57016337);
    stack(57016336);
    stack(int38);
    stack(int37);
    stack(int0);
    stack(int33);
    stack(int35);
    script21522();
    script16923(57016336, 57016354);
    var int39 = ((int37 / 2) - (IF_GETWIDTH(comp(870, 34)) / 2));
    var int40 = ((int38 / 2) - (IF_GETHEIGHT(comp(870, 34)) / 2));
    IF_SETPOSITION(int39, int40, 0, 0, comp(870, 34));
    return;
}