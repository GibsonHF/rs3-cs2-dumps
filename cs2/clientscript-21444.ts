//
function script21444(): void {
    var int4 = unk10981(int0);
    if ((int4 <= 0)) {
        stack(int2);
        stack(int3);
        return;
    };
    var int5 = int2;
    var int6 = int3;
    stack(0);
    stack(int2);
    var int2 = (int2 + 1);
    script15937(0, int3, 0, 0, 0, 10, 1, 0);
    CC_GETDYNAMICLAYER();
    var int3 = (int3 + 10);
    var string0 = "";
    var int7 = 0;
    var int8 = 0;
    var int9 = unk11096(int0);
    while ((int8 < int9)) {
        unk11157(int0, int8);
        string0 = [];
        if ((strcmp(string0, "") != 0)) {
            int7 = (script42(unk11095(int0, int8)) * -2);
            stack(int2);
            stack(string0);
            stack("");
            stack(int7);
            stack(0);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    int8 = 0;
    int9 = unk11066(int0);
    while ((int8 < int9)) {
        unk11156(int0, int8);
        string0 = [];
        if ((strcmp(string0, "") != 0)) {
            int7 = (script42(unk11094(int0, int8)) * -2);
            stack(int2);
            stack(string0);
            stack("");
            stack(int7);
            stack(0);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    int8 = 0;
    int9 = unk11067(int0);
    while ((int8 < int9)) {
        unk11155(int0, int8);
        string0 = [];
        string0 = script19624(int0, int8, string0);
        if ((strcmp(string0, "") != 0)) {
            if ((ACHIEVEMENT_CATEGORY(int0) == 5483)) {
                string0 = script19394(string0);
            };
            int7 = (script42(unk11093(int0, int8)) * -2);
            stack(int2);
            stack(string0);
            stack("");
            stack(int7);
            stack(0);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    int8 = 0;
    int9 = unk11068(int0);
    while ((int8 < int9)) {
        unk11154(int0, int8);
        string0 = [];
        if ((strcmp(string0, "") != 0)) {
            int7 = (script42(unk11092(int0, int8)) * -2);
            stack(int2);
            stack(string0);
            stack("");
            stack(int7);
            stack(0);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    int8 = 0;
    int9 = unk11069(int0);
    while ((int8 < int9)) {
        unk11153(int0, int8);
        string0 = [];
        if ((strcmp(string0, "") != 0)) {
            int7 = (script42(unk11091(int0, int8)) * -2);
            stack(int2);
            stack(string0);
            stack("");
            stack(int7);
            stack(0);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    int8 = 0;
    int9 = unk11074(int0);
    var int10 = -1;
    while ((int8 < int9)) {
        int10 = unk10999(int0, int8);
        if ((int10 != -1)) {
            int7 = (script42(unk11090(int0, int8)) * -2);
            stack(int2);
            stack(QUEST_GETNAME(int10));
            stack(quest_getparam(int10, 5968));
            stack(int7);
            stack(0);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    int8 = 0;
    int9 = ACHIEVEMENT_ACHIEVEMENT_REQ_COUNT(int0);
    var int11 = -1;
    var int12 = 0;
    while ((int8 < int9)) {
        int11 = unk11032(int0, int8);
        if ((int11 != -1)) {
            int7 = ACHIEVEMENT_REQSTATE(int11);
            if ((unk11152(int11) > DATE_RUNEDAY())) {
                int12 = 1;
            } else {
                int12 = 0;
            };
            stack(int2);
            stack(ACHIEVEMENT_GETNAME(int11));
            stack(script15321(int11));
            stack(int7);
            stack(int12);
            stack(int1);
            stack(int3);
            script21443();
            [int2, int3] = [];
        };
        int8 = (int8 + 1);
    };
    if ((((int5 + 1) == int2) && ((int6 + 10) == int3))) {
        stack(int5);
        stack(int6);
        return;
    };
    stack(int2);
    stack(int3);
    return;
}