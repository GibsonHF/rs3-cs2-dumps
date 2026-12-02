//
function script21317(): void {
    script21319();
    var int3 = [];
    var int4 = CC_SETPARAM_STRING(int3, 1609744, 1, -1, 0);
    if ((int4 <= 0)) {
        stack(0);
        return;
    };
    define_array[74](int4);
    define_array[65536](int4);
    define_array[131072](int4);
    var int5 = 0;
    while ((int5 < int4)) {
        pop_array(dbrow_findnext(int5));
        int5 = (int5 + 1);
    };
    var int6 = 0;
    var int7 = 0;
    int5 = 0;
    while ((int5 < int4)) {
        int6 = MAX(int6, dbrow_getfield(push_array(int5), 1609728, 0));
        int5 = (int5 + 1);
    };
    define_array[196608]((int6 + 1));
    int5 = 0;
    while ((int5 <= int6)) {
        pop_array[3](int5, 0);
        int5 = (int5 + 1);
    };
    var int8 = DB_LISTALL(391);
    define_array[262218](int8);
    int5 = 0;
    while ((int5 < int8)) {
        pop_array[4](dbrow_findnext(int5));
        int5 = (int5 + 1);
    };
    var int9 = 0;
    var int10 = -1;
    var int11 = -1;
    var int12 = -1;
    var int13 = -1;
    var int14 = 0;
    var int15 = 0;
    var int16 = -1;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    while ((int9 < int8)) {
        int10 = push_array[4](int9);
        int15 = DB_GETFIELDCOUNT(int10, 1601568);
        int14 = 0;
        while ((int14 < int15)) {
            int11 = dbrow_getfield(int10, 1601568, int14);
            int18 = DB_GETFIELDCOUNT(int11, 1605776);
            int16 = -1;
            int17 = 0;
            while ((int17 < int18)) {
                [int19, int20, int20, int20, int20, int20, int20, int12] = dbrow_getfield(int11, 1605776, int17);
                stack(int12);
                script19645();
                int13 = [];
                if ((int13 != -1)) {
                    int7 = dbrow_getfield(int13, 1609728, 0);
                    if (((int7 >= 0) && (int7 <= int6))) {
                        if ((int16 < 0)) {
                            int16 = script17431(int11, 2);
                        };
                        if ((push_array[3](int7) != 2)) {
                            pop_array[3](int7, 1);
                            stack(int10);
                            stack(int11);
                            stack(int14);
                            stack(int16);
                            stack(int17);
                            if ((script9296(int19, int12) == 2)) {
                                pop_array[3](int7, 2);
                            };
                        };
                    };
                };
                int17 = (int17 + 1);
            };
            int14 = (int14 + 1);
        };
        int9 = (int9 + 1);
    };
    var int21 = 0;
    var int22 = -1;
    int5 = 0;
    while ((int5 < int4)) {
        int7 = dbrow_getfield(push_array(int5), 1609728, 0);
        pop_array[1](int5, 0);
        if ((push_array[3](int7) == 1)) {
            pop_array[1](int5, 2);
        } else if ((push_array[3](int7) == 0)) {
            stack(push_array(int5));
            script3828();
            if ((STRING_LENGTH() > 0)) {
                pop_array[1](int5, 2);
            };
        };
        stack(push_array(int5));
        script16332();
        [int21, int22] = [];
        pop_array[2](int5, int22);
        if ((int21 == 1)) {
            pop_array[1]((unk11170[1](int5) + 1));
        };
        int5 = (int5 + 1);
    };
    var int23 = 4;
    script21396();
    if (BRANCH_EQUALS(0)) {
        int23 = 3;
    };
    var int24 = IF_GETWIDTH(IF_GETPARENTLAYER(IF_GETPARENTLAYER(int0)));
    var int25 = 0;
    var int26 = ((((10 * (int23 - 1)) + ((4 * 2) * int23)) + int25) + 16);
    var int27 = ((int24 - int26) / int23);
    var int28 = SCALE(int27, 4, 3);
    int27 = (int27 + (4 * 2));
    int28 = ((int28 + 4) + 45);
    var int29 = int25;
    var int30 = 0;
    var int31 = 0;
    var int32 = 0;
    while ((int31 < 3)) {
        int5 = 0;
        while ((int5 < int4)) {
            if ((MIN(push_array[1](int5), 2) == int31)) {
                int32 = 1;
                if ((int31 == 2)) {
                    int32 = 0;
                };
                int21 = script6428(MODULO(push_array[1](int5), 2), 1);
                stack(int0);
                stack(int1);
                stack(push_array(int5));
                stack(int29);
                stack(int30);
                stack(int27);
                stack(int28);
                stack(int2);
                stack(int32);
                stack(int21);
                stack(push_array[2](int5));
                script21318();
                if (BRANCH_EQUALS(1)) {
                    int29 = ((int29 + int27) + 10);
                    if (((int29 + int27) > int24)) {
                        int29 = int25;
                        int30 = ((int30 + int28) + 10);
                    };
                };
            };
            int5 = (int5 + 1);
        };
        int31 = (int31 + 1);
    };
    if (((int29 > int25) && ((int29 + int27) < int24))) {
        int30 = (int30 + int28);
    };
    stack(int30);
    return;
}