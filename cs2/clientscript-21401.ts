//
function script21401(): void {
    switch (DB_GETROWTABLE(int2)) {
        case 393: {
            break;
        }
        case 394: {
            script12478(`Wrong database, node ${inttostring(dbrow_getfield(int2, 1613824, 0), 10)} may be assigned as a path node by mistake.`);
            script21395();
            return;
        }
        default: {
            script12478("Wrong database, ignoring path populate & closing");
            script21395();
            return;
        }
    };
    var int4 = dbrow_getfield(int2, 1609824, 0);
    script21396();
    var int5 = [];
    stack(81592327);
    stack(int2);
    stack(int5);
    stack(int3);
    script21402();
    var int6 = 330;
    switch (int5) {
        case 0: {
            int6 = 330;
            break;
        }
        case 1: {
            int6 = 480;
            break;
        }
        case 2: {
            int6 = 630;
            break;
        }
    };
    var int7 = SCALE(int6, 3, 4);
    var int8 = script12377(dbrow_getfield(int2, 1609840, 0), 100, 254);
    var int9 = script12377(SCALE(int8, 330, int6), 100, 254);
    var int10 = ((int9 - int8) / 2);
    var int11 = MAX(int8, SCALE(100, 100, 120));
    var int12 = (int7 * int4);
    var int13 = 0;
    var int14 = DB_GETFIELDCOUNT(int2, 1609872);
    var int15 = -1;
    var int16 = 0;
    var int17 = 0;
    var int18 = 0;
    var int19 = 0;
    var int20 = 0;
    stack(varbitclient_14894);
    stack(0);
    script21458();
    var int21 = [];
    int13 = 0;
    while ((int13 < int14)) {
        [int16, int17, int18, int15] = dbrow_getfield(int2, 1609872, int13);
        if ((int17 == -1)) {
            int19 = (int19 + int8);
            if (((int19 + int8) > int12)) {
                int19 = 0;
                int20 = (int20 + int11);
            };
        } else {
            int19 = ((SCALE(int17, 16384, int7) + (int16 * int7)) + int10);
            int20 = (SCALE(int18, 16384, int6) + int10);
        };
        if ((int3 == 1)) {
            if ((CC_FINDBYCATEGORY(int1, int13, 0) == 1)) {
                CC_SETSIZE(int8, int11, 0, 0);
                CC_SETPOSITION(int19, int20, 0, 0);
                if ((CC_FINDBYCATEGORY(int1, int13, 1) == 1)) {
                    CC_SETSIZE(int8, int8, 0, 0);
                };
                if ((CC_FINDBYCATEGORY(int1, int13, 16) == 1)) {
                    script16926(16357, 1, 22, 11);
                };
            } else {
                script15938(int1, int13, 0, int19, int20, 0, 0, int8, int11, 0, 0);
                script15937(int13, 1, 0, 0, 0, 0, int8, int8, 0, 0);
                stack(int15);
                stack(2);
                stack(2);
                stack(int13);
                stack(varbitclient_14894);
                stack(2);
                stack(1);
                stack(int8);
                script21359();
            };
        } else {
            script15938(int1, int13, 0, int19, int20, 0, 0, int8, int11, 0, 0);
            script15937(int13, 1, 0, 0, 0, 0, int8, int8, 0, 0);
            stack(int15);
            stack(2);
            stack(2);
            stack(int13);
            stack(varbitclient_14894);
            stack(2);
            stack(1);
            stack(int8);
            script21359();
        };
        int13 = (int13 + 1);
    };
    var int22 = IF_GETPARENTLAYER(int0);
    CC_DELETEALL(comp(1245, 8));  // adventure_guide_path_embed:path_scrollbar
    if (((int3 == 0) || (int12 <= IF_GETWIDTH(int22)))) {
        IF_SETSCROLLPOS(0, 0, int0);
    };
    var int23 = 0;
    if ((int12 > IF_GETWIDTH(int22))) {
        IF_SETSCROLLSIZE(int12, 0, int0);
        script11147(81592328, int0);
        if ((((int21 != -1) && (int3 == 1)) && (CC_FIND(int1, int21) == 1))) {
            int23 = ((CC_GETX() + (CC_GETWIDTH() / 2)) - (IF_GETWIDTH(int0) / 2));
            int23 = (IF_GETWIDTH(int22) * (int23 / IF_GETWIDTH(int22)));
            IF_SETSCROLLPOS(int23, 0, int0);
            script1702(81592328, int0, int23, 1);
        };
    };
    return;
}