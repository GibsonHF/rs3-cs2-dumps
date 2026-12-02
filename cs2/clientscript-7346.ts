//
function script7346(): void {
    var int0 = 97386510;
    var int1 = cc_getparam(4261);
    var int2 = cc_getparam(6169);
    var int3 = cc_getparam(7766);
    var int4 = cc_getparam(7767);
    var int5 = cc_getparam(7768);
    var int6 = cc_getparam(7769);
    var int7 = cc_getparam(7770);
    var int8 = cc_getparam(7771);
    var int9 = cc_getparam(7773);
    var string0 = cc_getparam(4262);
    var int10 = 0;
    var int11 = -1;
    var int12 = -1;
    var int13 = 0;
    var int14 = 0;
    var int15 = 0;
    var int16 = 0;
    var int17 = 200;
    var string1 = "";
    var int18 = 1;
    var int19 = -1;
    var int20 = 1;
    while ((int10 < 8)) {
        switch (int10) {
            case 0: {
                int11 = int1;
                break;
            }
            case 1: {
                int11 = int2;
                break;
            }
            case 2: {
                int11 = int3;
                break;
            }
            case 3: {
                int11 = int4;
                break;
            }
            case 4: {
                int11 = int5;
                break;
            }
            case 5: {
                int11 = int6;
                break;
            }
            case 6: {
                int11 = int7;
                break;
            }
            case 7: {
                int11 = int8;
                break;
            }
        };
        if ((int11 != -1)) {
            stack(217136);
            stack(int11);
            DB_FIND(0);
            int12 = dbrow_findnext();
            if ((int12 != -1)) {
                int13 = (int13 + 1);
            };
        };
        int10 = (int10 + 1);
    };
    if ((int13 == 0)) {
        return;
    };
    if ((int13 > 1)) {
        int17 = 300;
    };
    if ((script6431() == 1)) {
        int17 = 300;
    };
    if ((int9 == 1)) {
        if ((PLAYERMEMBER() == 0)) {
            string1 = "Membership<br>";
        } else if ((MAP_MEMBERS() == 0)) {
            string1 = "Log in to a Members' World<br>";
        };
    };
    if ((STRING_LENGTH(string1) > 0)) {
        int18 = 0;
        int19 = 15413039;
    };
    if ((int13 > 1)) {
        int20 = 0;
        if ((STRING_LENGTH(string1) > 0)) {
            int15 = script16462(int0, 0, int15, int17, int18, string1);
            int15 = script14748(int0, 0, int15);
        };
    };
    int10 = 0;
    while ((int10 < 8)) {
        switch (int10) {
            case 0: {
                int11 = int1;
                break;
            }
            case 1: {
                int11 = int2;
                break;
            }
            case 2: {
                int11 = int3;
                break;
            }
            case 3: {
                int11 = int4;
                break;
            }
            case 4: {
                int11 = int5;
                break;
            }
            case 5: {
                int11 = int6;
                break;
            }
            case 6: {
                int11 = int7;
                break;
            }
            case 7: {
                int11 = int8;
                break;
            }
        };
        if ((int11 != -1)) {
            stack(217136);
            stack(int11);
            DB_FIND(0);
            int12 = dbrow_findnext();
            if ((int12 != -1)) {
                int16 = IF_GETNEXTSUBID(int0);
                int14 = (int14 + 1);
                stack(int12);
                stack(int9);
                stack(int17);
                stack(int15);
                stack(int16);
                stack(MODULO(int14, 2));
                stack(int20);
                script21781();
                [int15, int16] = [];
            };
        };
        int10 = (int10 + 1);
    };
    IF_SETSIZE(int17, (int15 - 2), 0, 0, int0);
    return;
}