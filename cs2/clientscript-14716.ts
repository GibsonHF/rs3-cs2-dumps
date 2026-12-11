//
function script14716(int0: number, string0: string): void {
    if ((int1 == -1)) {
        return;
    };
    var string0 = struct_getparam(int1, 2575);
    var string1 = "Also requires: ";
    var int4 = struct_getparam(int1, 2576);
    var string2 = "";
    var int5 = -1;
    var int6 = 0;
    var int7 = 0;
    var int8 = 0;
    var int9 = -1;
    var int10 = 0;
    var int11 = -1;
    var string3 = "";
    var int12 = -1;
    var int13 = 0;
    if ((int2 != -1)) {
        switch (DB_GETROWTABLE(int2)) {
            case 5: {
                if ((DB_GETFIELDCOUNT(int2, 20688) > 0)) {
                    if ((STRING_LENGTH(string0) > 0)) {
                        string0 = strconcat(string0, ", ");
                    };
                    string0 = strconcat(string0, `${script12051(int2, 0)} Technology`);
                };
                break;
            }
        };
    };
    if ((int4 > 0)) {
        if ((STRING_LENGTH(string0) > 0)) {
            string0 = strconcat(string0, ", ");
        };
        if ((script1432() >= int4)) {
            string0 = strconcat(string0, `<str>${inttostring(int4, 10)} Combat</str>`);
        } else {
            string0 = strconcat(string0, `${inttostring(int4, 10)} Combat`);
        };
    };
    int13 = (int13 + 1);
    while ((int13 <= 3)) {
        stack(int1);
        stack(int13);
        script21604();
        [string2, int5, int6, int9, int10] = [];
        int7 = 0;
        int8 = 1;
        if (((int5 != -1) && (int6 > 0))) {
            int7 = 1;
            if ((WORLDMAP_GETDISPLAYCOORD(int5) < int6)) {
                int8 = 0;
            };
        };
        if (((int9 != -1) && (int10 > 0))) {
            int7 = 1;
            if ((STAT_BASE(int9) < int10)) {
                int8 = 0;
            };
        };
        if (((STRING_LENGTH(string2) > 0) && (int7 == 1))) {
            if ((STRING_LENGTH(string0) > 0)) {
                string0 = strconcat(string0, ", ");
            };
            if ((int8 == 1)) {
                string0 = strconcat(string0, `<str>${string2}</str>`);
            } else {
                string0 = strconcat(string0, string2);
            };
        };
    };
    int13 = 0;
    int13 = (int13 + 1);
    while ((int13 <= 3)) {
        stack(int1);
        stack(int13);
        script21605();
        [int9, int10] = [];
        if (((int9 != -1) && (int10 > 0))) {
            if ((STRING_LENGTH(string0) > 0)) {
                string0 = strconcat(string0, ", ");
            };
            if ((STAT_BASE(int9) >= int10)) {
                stack(string0);
                stack("<str>");
                stack(int9);
                script21267();
                string0 = strconcat(` ${inttostring(int10, 10)} ${enum_getvalue(17, 36, 680, int9)}</str>`);
            } else {
                stack(string0);
                stack(int9);
                script21267();
                string0 = strconcat(` ${inttostring(int10, 10)} ${enum_getvalue(17, 36, 680, int9)}`);
            };
        };
    };
    int13 = 0;
    int13 = (int13 + 1);
    while ((int13 <= 3)) {
        stack(int1);
        stack(int13);
        script21606();
        int11 = [];
        if ((int11 != -1)) {
            string3 = script2103(int11);
            if ((STRING_LENGTH(string0) > 0)) {
                string0 = strconcat(string0, ", ");
            };
            if ((script18522(int11) == 1)) {
                string0 = strconcat(string0, `<str><sprite=22471> ${string3}</str>`);
            } else {
                string0 = strconcat(string0, `<sprite=22471> ${string3}`);
            };
        };
    };
    if ((STRING_LENGTH(string0) == 0)) {
        return;
    };
    string0 = strconcat(string1, string0);
    CC_CREATE[1](comp(1218, 251), 4, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
    CC_SETPOSITION[1](109, (int0 + 22), 0, 0);
    CC_SETTEXTFONT[1](26 as fontmetrics);
    CC_SETTEXTSHADOW[1](true);
    CC_SETTEXT[1](string0);
    if ((int3 == 1)) {
        CC_SETCOLOUR[1](script10495(5));
    } else {
        CC_SETCOLOUR[1](script10495(3));
    };
    CC_SETTEXTALIGN[1](1, 1, 13);
    CC_SETMAXLINES[1](1);
    CC_SETSIZE[1](455, 22, 0, 0);
    return;
}