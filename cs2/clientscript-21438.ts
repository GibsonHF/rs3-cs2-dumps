//
function script21438(): void {
    var int9 = 11;
    script10092(int4);
    var string0 = [];
    var int10 = dbrow_getfield(int4, 1613984, 0);
    var int11 = dbrow_getfield(int4, 1614000, 0);
    var int12 = dbrow_getfield(int4, 1614016, 0);
    var int13 = dbrow_getfield(int4, 1614032, 0);
    var int14 = dbrow_getfield(int4, 1614048, 0);
    var int15 = dbrow_getfield(int4, 1614064, 0);
    var int16 = dbrow_getfield(int4, 1614224, 0);
    var int17 = dbrow_getfield(int4, 1614144, 0);
    var int18 = dbrow_getfield(int4, 1613968, 0);
    var int19 = -1;
    var int20 = -1;
    var int21 = -1;
    script10676(int4);
    [int20, int21] = [];
    if (((int20 == -1) && (int21 == -1))) {
        int20 = 30108;
    };
    var int22 = dbrow_getfield(int4, 1613936, 0);
    stack(int0);
    script21425();
    var int23 = [];
    var int24 = 132;
    var int25 = 100;
    var int26 = 0;
    var int27 = 0;
    var int28 = 0;
    var int29 = 4;
    var int30 = 0;
    var int31 = 0;
    var int32 = 0;
    var int33 = 40;
    var int34 = 2;
    var int35 = 42;
    var int36 = (((int35 + int25) + 12) + 4);
    var int37 = 0;
    var int5 = IF_GETWIDTH(int0);
    if ((int11 != -1)) {
        int24 = SCALE(int25, 235, 250);
        int22 = struct_getparam(int11, 3038);
    };
    if ((int22 == -1)) {
        if ((int20 == -1)) {
            if ((int21 != -1)) {
                int24 = SCALE(int25, 32, 36);
            } else {
                int24 = int25;
                int22 = int20;
                int20 = -1;
            };
        } else {
            int24 = int25;
            int22 = int20;
            int20 = -1;
        };
    };
    int24 = int25;
    var int38 = MIN((int5 - 40), (((int5 / 2) + ((int24 + 12) / 2)) + 4));
    var int39 = ((int35 + int25) + 12);
    var int40 = -1;
    var int41 = -1;
    var string1 = "";
    var string2 = "";
    var int42 = int9;
    var int43 = -1;
    stack(int0);
    stack(0);
    stack(int9);
    int9 = (int9 + 1);
    script15938(0, int35, 1, 0, (int24 + 12), (int25 + 12), 0, 0);
    stack(0);
    stack(int9);
    int9 = (int9 + 1);
    script17601(0, 0, 1, 0, (int24 + 12), (int25 + 12), 0, 0, 21330, "");
    stack(0);
    stack(int9);
    int9 = (int9 + 1);
    script7918(0, 0, 1, 1, 0, 0, 1, 1, int22);
    if (((int22 == -1) && (int21 != -1))) {
        CC_SETOBJECT_HIGHRES(int21);
    };
    CC_GETDYNAMICLAYER();
    CC_GETDYNAMICLAYER();
    var int44 = -1;
    var string3 = "";
    if ((int11 != -1)) {
        int19 = struct_getparam(int11, 1347);
        stack(0);
        stack(int9);
        int9 = (int9 + 1);
        script15937(0, 0, 1, 0, (int24 + 4), (int25 + 4), 0, 0);
        stack(0);
        stack(int9);
        int9 = (int9 + 1);
        script9599(0, 0, 0, 0, 0, 0, 1, 1);
        CC_SETNPCMODEL(int19);
        int44 = enum_getvalue(32, 6, 5928, int19);
        if ((int44 != -1)) {
            CC_SETMODELANIM(int44);
        };
        CC_SETMODELANGLE(0, struct_getparam(int11, 3041), 0, 0, 0, (struct_getparam(int11, 3040) * 2));
        int40 = 2;
        string1 = "Open Bestiary";
        int41 = struct_getparam(53979, 3496);
        string2 = struct_getparam(int11, 1348);
    } else if ((int10 != -1)) {
        int40 = 0;
        string1 = "Open Quest Overview";
        int41 = struct_getparam(53977, 3496);
        string2 = `${string0}/Quick guide`;
        int37 = 1;
    } else if ((int17 != -1)) {
        int40 = 1;
        string1 = "Open Skill Guide";
        int41 = 24429;
        string2 = enum_getvalue(17, 36, 680, int17);
        int43 = 70;
    } else if ((int15 == 1)) {
        int40 = 7;
        string1 = "Open Combat Mastery";
        int41 = 34772;
        if ((int18 != -1)) {
            string2 = ACHIEVEMENT_GETNAME(int18);
        };
        int43 = 64;
    } else if ((int18 != -1)) {
        int40 = 4;
        string1 = "View Achievement";
        int41 = struct_getparam(53980, 3496);
        string2 = ACHIEVEMENT_GETNAME(int18);
        int43 = 64;
    } else if ((int12 != -1)) {
        int40 = 5;
        string1 = "Open Boss Collection Log";
        int41 = 26785;
    } else if ((int13 != -1)) {
        if ((int14 != -1)) {
            int40 = 8;
            string1 = "Open Collection Log";
            int41 = 26785;
        } else if ((int16 >= 0)) {
            int40 = 6;
            string1 = "Open Area Task Sets";
            int41 = 34770;
        } else if ((int4 == 7847)) {
            int40 = 10;
            string1 = "Open Customisations";
            int41 = struct_getparam(32482, 3496);
        };
    } else if ((int16 >= 0)) {
        int40 = 6;
        string1 = "Open Area Task Sets";
        int41 = 34770;
    } else if ((int4 == 7847)) {
        int40 = 10;
        string1 = "Open Customisations";
        int41 = struct_getparam(32482, 3496);
    };
    if (((((int43 != -1) && (int20 == -1)) && (int21 == -1)) && (CC_FINDBYCATEGORY(int0, 0, (int42 + 2)) == 1))) {
        CC_SETSIZE(int43, int43, 0, 0);
    };
    if ((((int40 != -1) || (int37 == 1)) || (STRING_LENGTH(string2) > 0))) {
        if ((CC_FINDBYCATEGORY(int0, 0, int42) == 1)) {
            CC_SETSIZE(((int24 + 12) + 72), (int25 + 12), 0, 0);
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script10028(0, 0, 2, 1, 32, 104, 0, 0, 1, 4);
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script15937(0, 0, 2, 0, 32, 32, 0, 0);
            script7862(0, 9, 0, 0, 2, 0, 32, 32, 0, 0, callback(script14908), script734(STRING_LENGTH(string2)), 1, 0, 0);
            CC_SETOP(1, "Search Wiki");
            stack(21439);
            stack(string2);
            stack(int4);
            CC_SETONOP("si");
            string3 = "Search the RuneScape Wiki for further information and guides.";
            CC_SETONMOUSEREPEAT(callback(script3876, string3, -2147483645, -2147483643));
            CC_SENDTOFRONT();
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script7918(0, 0, 1, 1, 24, 24, 0, 0, 37088);
            CC_GETDYNAMICLAYER();
            CC_GETDYNAMICLAYER();
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script15937(0, 0, 2, 0, 32, 32, 0, 0);
            script7862(0, 3, 0, 0, 2, 1, 32, 32, 0, 0, callback(script14908), int37, 1, 0, 0);
            CC_SETOP(1, "Show on Map");
            string3 = "Show on Map";
            CC_SETONMOUSEREPEAT(callback(script3876, string3, -2147483645, -2147483643));
            CC_SENDTOFRONT();
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script7918(0, 0, 1, 1, 24, 24, 0, 0, 18813);
            if ((int37 == 0)) {
                CC_SETCOLOUR(5395026);
            };
            CC_GETDYNAMICLAYER();
            CC_GETDYNAMICLAYER();
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script15937(0, 0, 2, 0, 32, 32, 0, 0);
            script7862(0, int40, 0, 0, 2, 2, 32, 32, 0, 0, callback(script14908), script4228(int40, 0, 1), 1, 0, 0);
            CC_SETOP(1, string1);
            CC_SENDTOFRONT();
            string3 = string1;
            CC_SETONMOUSEREPEAT(callback(script3876, string3, -2147483645, -2147483643));
            stack(0);
            stack(int9);
            int9 = (int9 + 1);
            script7918(0, 0, 1, 1, 24, 24, 0, 0, int41);
        };
        if ((int23 == 1)) {
            int20 = -1;
        };
    };
    var int45 = (4 * 2);
    var int46 = (4 * 4);
    if ((int20 != -1)) {
        int45 = (40 + (4 * 2));
        int46 = (40 + (4 * 4));
        stack(int0);
        stack(int9);
        int9 = (int9 + 1);
        script2994(8, 4, 0, 0, 32, 32, 0, 0, int20);
    };
    var int47 = (int36 + IF_GETY(int0));
    stack(int0);
    stack(int9);
    int9 = (int9 + 1);
    script20480(int45, int32, 0, 0, int46, int33, 1, 0, 21334, string0, -1, 1, 1);
    CC_SETTEXTALIGN(1, 1, 12);
    CC_SETMAXLINES(int34);
    IF_SETPOSITION(0, (int47 + 4), 1, 0, int1);
    IF_SETSIZE(16, ((int47 + int7) + (4 * 2)), 1, 1, int1);
    IF_SETSIZE(0, int36, 1, 0, int0);
    IF_SETSIZE(int6, 0, 1, 1, int2);
    IF_SETSIZE(16, 0, 0, 1, int3);
    stack(int36);
    return;
}