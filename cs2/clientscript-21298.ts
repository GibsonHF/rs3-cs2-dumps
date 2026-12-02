//
function script21298(): void {
    if ((int2 != -1)) {
        switch (int2) {
            case 17823:
            case 17826:
            case 17827:
            case 17828:
            case 17824:
            case 17829:
            case 17830:
            case 17831:
            case 17825:
            case 17832:
            case 17833:
            case 17834: {
                stack(1);
                stack("");
                return;
            }
            case 48770: {
                stack(2880);
                stack("");
                return;
            }
            case 38643: {
                stack(2520);
                stack("");
                return;
            }
            case 32264: {
                stack(0);
                stack("Instant");
                return;
            }
            case 32665: {
                stack(0);
                stack("Grows by gaining experience in the skill attuned to the harmony pillar.");
                return;
            }
        };
        if ((int0 == -1 as cs2enum)) {
            stack(int2);
            script21301();
            var int0 = [];
        };
        if ((int1 == -1)) {
            var int1 = item_getparam(int2, 90);
            if ((int1 == 0)) {
                stack(0);
                stack("");
                return;
            };
        };
    };
    if ((int0 == -1 as cs2enum)) {
        stack(0);
        stack("");
        return;
    };
    var int3 = 0;
    var int4 = 0;
    var int5 = 0;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = 5;
    if ((varplayer_12314 > 0)) {
        int9 = 1;
    };
    var int10 = 0;
    while ((int10 < 256)) {
        int4 = enum_getvalue(0, 0, int0, int1);
        if ((int4 == 0)) {
            stack(int3);
            stack("");
            return;
        };
        int5 = GETBIT_RANGE(int4, 23, 28);
        int6 = GETBIT_RANGE(int4, 7, 14);
        int7 = GETBIT_RANGE(int4, 29, 31);
        if (((int5 != 3) && (int5 != 7))) {
            stack(int3);
            stack("");
            return;
        };
        int8 = 1;
        if ((int7 > 0)) {
            int8 = enum_getvalue(0, 0, 82, int7);
        };
        int3 = (int3 + (int8 * int9));
        int1 = MODULO((int1 + int6), 256);
        int10 = (int10 + 1);
    };
    stack(int3);
    stack("");
    return;
}