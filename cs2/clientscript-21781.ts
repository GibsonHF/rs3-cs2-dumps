//
function script21781(): void {
    var int7 = 97386510;
    var string0 = dbrow_getfield(int0, 217120, 0);
    var int8 = dbrow_getfield(int0, 217232, 0);
    var int9 = 0;
    var int10 = 0;
    [int9, int10] = dbrow_getfield(int0, 217248, 0);
    var int11 = 1;
    var string1 = "";
    if (((int6 == 1) && (int1 == 1))) {
        if ((PLAYERMEMBER() == 0)) {
            string1 = "Membership<br>";
        } else if ((MAP_MEMBERS() == 0)) {
            string1 = "Log in to a Members' World<br>";
        };
    };
    if (((STAT_BASE(21 as stat) < int9) || (STAT_BASE(18 as stat) < int10))) {
        int11 = 0;
    } else if ((int1 == 1)) {
        if (((PLAYERMEMBER() == 0) || (MAP_MEMBERS() == 0))) {
            int11 = 0;
        };
    };
    var int12 = 50;
    var int13 = 50;
    var int14 = 145;
    var int15 = 0;
    var int16 = 0;
    var int17 = 0;
    var int18 = 26;
    var int19 = 26;
    if ((script6431() == 1)) {
        int18 = 28;
        int19 = 28;
    };
    if (((strcmp(string0, "null") != 0) && (strcmp(string0, "") != 0))) {
        CC_CREATE(int7, 4, int4);
        CC_SETPOSITION(4, int3, 0, 0);
        CC_SETTEXT(string0);
        CC_SETSIZE((2 * 4), script7593(CC_GETTEXT(), (int2 - (2 * 4)), 58, enum_getvalue(25, 0, 8549, 58)), 1, 0);
        CC_SETTEXTFONT(58 as fontmetrics);
        if ((MAP_MEMBERS() == 0)) {
            if ((int1 == 1)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(script10495(0));
            };
        } else {
            CC_SETCOLOUR(script10495(0));
        };
        CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, 58));
        var int4 = (int4 + 1);
        var int3 = ((int3 + CC_GETHEIGHT()) + (2 * 2));
        CC_CREATE(int7, 9, int4);
        CC_SETPOSITION(0, int3, 0, 0);
        CC_SETSIZE(0, 0, 1, 0);
        CC_SETCOLOUR(script10495(8));
        int4 = (int4 + 1);
        int3 = (int3 + 1);
        CC_CREATE(int7, 9, int4);
        CC_SETPOSITION(0, int3, 0, 0);
        CC_SETSIZE(0, 0, 1, 0);
        CC_SETCOLOUR(script10495(7));
        int4 = (int4 + 1);
        int3 = ((int3 + 1) + (2 * 2));
    };
    var int20 = 0;
    var int21 = 10;
    define_array(int21);
    define_array[65536](int21);
    var int22 = 0;
    while ((int20 < int21)) {
        if ((int22 == 0)) {
            if ((int20 == 0)) {
                pop_array(int20, 0);
            } else {
                pop_array(int20, (push_array[1]((int20 - 1)) + 4));
            };
            pop_array[1](int20, STRING_INDEXOF_STRING(string1, "<br>", push_array(int20)));
            if ((push_array[1](int20) == -1)) {
                int22 = 1;
                pop_array[1](int20, STRING_LENGTH(string1));
            } else {
                int20 = (int20 + 1);
            };
        };
        int21 = int20;
        if ((STRING_LENGTH(string1) > 0)) {
            int20 = 0;
            CC_CREATE[1](int7, 3, int4);
            CC_SETPOSITION[1](0, int3, 0, 0);
            CC_SETFILL[1](1);
            if ((int5 == 1)) {
                CC_SETCOLOUR[1](3024933);
            } else {
                CC_SETCOLOUR[1](2367774);
            };
            var int5 = MODULO((int5 + 1), 2);
            int4 = (int4 + 1);
            int3 = (int3 + 8);
            CC_CREATE(int7, 4, int4);
            CC_SETPOSITION(4, int3, 0, 0);
            CC_SETTEXT("Requirements:");
            CC_SETSIZE((2 * 4), script7593(CC_GETTEXT(), (int2 - (2 * 4)), int18, 0), 1, 0);
            CC_SETTEXTFONT(int18);
            if ((MAP_MEMBERS() == 0)) {
                if ((int1 == 1)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(script10495(3));
                };
            } else {
                CC_SETCOLOUR(script10495(3));
            };
            CC_SETTEXTALIGN(0, 1, 0);
            int4 = (int4 + 1);
            int3 = ((int3 + CC_GETHEIGHT()) + 8);
            int12 = 16;
            int13 = 16;
            int15 = ((4 + int12) + 4);
            while ((int20 < int21)) {
                if ((int20 < 4)) {
                    CC_CREATE(int7, 5, int4);
                    CC_SETPOSITION(4, int3, 0, 0);
                    CC_SETSIZE(int12, int13, 0, 0);
                    if ((int20 == 3)) {
                        if ((int21 > 4)) {
                            CC_SETGRAPHIC(18944 as graphic);
                        } else {
                            CC_SETGRAPHIC(21342 as graphic);
                        };
                    } else {
                        CC_SETGRAPHIC(21342 as graphic);
                    };
                    int4 = (int4 + 1);
                    CC_CREATE(int7, 4, int4);
                    CC_SETPOSITION(int15, int3, 0, 0);
                    CC_SETTEXT(SUBSTRING(string1, push_array(int20), push_array[1](int20)));
                    int16 = script7593(CC_GETTEXT(), ((int2 - int15) - 4), int19, 0);
                    if ((int16 < int13)) {
                        int16 = int13;
                        CC_SETTEXTALIGN(0, 1, 0);
                    } else {
                        CC_SETTEXTALIGN(0, 0, 0);
                    };
                    CC_SETSIZE((int15 + 4), int16, 1, 0);
                    CC_SETTEXTFONT(int19);
                    if ((MAP_MEMBERS() == 0)) {
                        if ((int1 == 1)) {
                            CC_SETCOLOUR(15413039);
                        } else {
                            CC_SETCOLOUR(16777215);
                        };
                    } else {
                        CC_SETCOLOUR(16777215);
                    };
                    int4 = (int4 + 1);
                    int3 = ((int3 + CC_GETHEIGHT()) + 2);
                    int20 = (int20 + 1);
                };
                int3 = (int3 + 8);
                CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
                int12 = 50;
                int13 = 50;
                var int23 = -1;
                var int24 = 0;
                var int25 = 0;
                var int26 = 0;
                CC_CREATE[1](int7, 3, int4);
                CC_SETPOSITION[1](0, int3, 0, 0);
                CC_SETFILL[1](1);
                if ((int5 == 1)) {
                    CC_SETCOLOUR[1](3024933);
                } else {
                    CC_SETCOLOUR[1](2367774);
                };
                int5 = MODULO((int5 + 1), 2);
                int4 = (int4 + 1);
                int12 = 35;
                int13 = 35;
                int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
                CC_CREATE(int7, 4, int4);
                CC_SETTEXTFONT(29 as fontmetrics);
                CC_SETTEXT("Bait");
                CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
                CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
                int15 = ((int12 + 1) + int17);
                int24 = (int3 + 2);
                if ((CC_GETHEIGHT() <= 15)) {
                    int3 = int24;
                };
                CC_SETPOSITION(int15, int3, 0, 0);
                if ((int11 == 0)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = ((int24 + enum_getvalue(25, 0, 8549, 29)) + 5);
                int12 = 30;
                int13 = 30;
                int17 = 5;
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(int15, (int3 - 1), 0, 0);
                CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
                CC_SETGRAPHIC(18269 as graphic);
                int4 = (int4 + 1);
                CC_CREATE(int7, 5, int4);
                CC_SETSIZE(int12, int13, 0, 0);
                CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
                CC_SETOBJECT(int8, -1);
                int4 = (int4 + 1);
                int15 = (int15 + ((int12 + 1) + int17));
                CC_CREATE(int7, 4, int4);
                CC_SETPOSITION(int15, int3, 0, 0);
                CC_SETTEXT(OC_NAME(int8));
                CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
                int16 = MAX(int13, script7593(CC_GETTEXT(), ((int2 - int15) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
                CC_SETSIZE((int15 + 4), int16, 1, 0);
                CC_SETTEXTFONT(int19);
                if ((int11 == 0)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = (int3 + (int16 + 8));
                int12 = 35;
                int13 = 35;
                int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
                CC_CREATE(int7, 4, int4);
                CC_SETTEXTFONT(29 as fontmetrics);
                CC_SETTEXT("Rewards");
                CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
                CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
                int15 = ((int12 + 1) + int17);
                CC_SETPOSITION(int15, int3, 0, 0);
                if ((int11 == 0)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = (int3 + (enum_getvalue(25, 0, 8549, 29) + 5));
                int12 = 30;
                int13 = 30;
                int17 = 5;
                var int27 = DB_GETFIELDCOUNT(int0, 217296);
                var int28 = 0;
                var int29 = -1;
                while ((int28 < int27)) {
                    int29 = dbrow_getfield(int0, 217296, int28);
                    CC_CREATE(int7, 5, int4);
                    CC_SETPOSITION(int15, (int3 - 1), 0, 0);
                    CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
                    CC_SETGRAPHIC(18269 as graphic);
                    int4 = (int4 + 1);
                    CC_CREATE(int7, 5, int4);
                    CC_SETSIZE(int12, int13, 0, 0);
                    CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
                    CC_SETOBJECT(int29, -1);
                    int4 = (int4 + 1);
                    CC_CREATE(int7, 4, int4);
                    CC_SETPOSITION((((int15 + int12) + 1) + int17), int3, 0, 0);
                    CC_SETTEXT(OC_NAME(int29));
                    CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
                    int16 = MAX(int13, script7593(CC_GETTEXT(), (((((int2 - int15) - int12) - 1) - int17) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
                    CC_SETSIZE(((((int15 + int12) + 1) + int17) + 4), int16, 1, 0);
                    CC_SETTEXTFONT(int19);
                    if ((int11 == 0)) {
                        CC_SETCOLOUR(15413039);
                    } else {
                        CC_SETCOLOUR(16777215);
                    };
                    int4 = (int4 + 1);
                    int3 = (int3 + (int16 + 8));
                    int25 = int3;
                    int28 = (int28 + 1);
                };
                int12 = 35;
                int13 = 35;
                int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
                int15 = 4;
                int3 = int24;
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(int15, (int3 - 1), 0, 0);
                CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
                CC_SETGRAPHIC(18269 as graphic);
                int4 = (int4 + 1);
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(int15, int3, 0, 0);
                CC_SETSIZE(int12, int13, 0, 0);
                CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 23));
                int4 = (int4 + 1);
                CC_CREATE(int7, 4, int4);
                CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
                CC_SETTEXT(`Lvl ${inttostring(int9, 10)}`);
                CC_SETTEXTALIGN(1, 1, 0);
                CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
                CC_SETTEXTFONT(int19);
                if ((int11 == 0)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = ((((int24 + int13) + enum_getvalue(25, 0, 8549, int19)) + 8) + 2);
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(int15, (int3 - 1), 0, 0);
                CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
                CC_SETGRAPHIC(18269 as graphic);
                int4 = (int4 + 1);
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(int15, int3, 0, 0);
                CC_SETSIZE(int12, int13, 0, 0);
                CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 20));
                int4 = (int4 + 1);
                CC_CREATE(int7, 4, int4);
                CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
                CC_SETTEXT(`Lvl ${inttostring(int10, 10)}`);
                CC_SETTEXTALIGN(1, 1, 0);
                CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
                CC_SETTEXTFONT(int19);
                if ((int11 == 0)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = (int3 + (((int13 + enum_getvalue(25, 0, 8549, int19)) + 8) + 2));
                int3 = MAX(int3, int25);
                CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
                stack(int3);
                stack(int4);
                return;
            };
            int3 = (int3 + 8);
            CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
        };
        int12 = 50;
        int13 = 50;
        int23 = -1;
        int24 = 0;
        int25 = 0;
        int26 = 0;
        CC_CREATE[1](int7, 3, int4);
        CC_SETPOSITION[1](0, int3, 0, 0);
        CC_SETFILL[1](1);
        if ((int5 == 1)) {
            CC_SETCOLOUR[1](3024933);
        } else {
            CC_SETCOLOUR[1](2367774);
        };
        int5 = MODULO((int5 + 1), 2);
        int4 = (int4 + 1);
        int12 = 35;
        int13 = 35;
        int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
        CC_CREATE(int7, 4, int4);
        CC_SETTEXTFONT(29 as fontmetrics);
        CC_SETTEXT("Bait");
        CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
        CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
        int15 = ((int12 + 1) + int17);
        int24 = (int3 + 2);
        if ((CC_GETHEIGHT() <= 15)) {
            int3 = int24;
        };
        CC_SETPOSITION(int15, int3, 0, 0);
        if ((int11 == 0)) {
            CC_SETCOLOUR(15413039);
        } else {
            CC_SETCOLOUR(16777215);
        };
        int4 = (int4 + 1);
        int3 = ((int24 + enum_getvalue(25, 0, 8549, 29)) + 5);
        int12 = 30;
        int13 = 30;
        int17 = 5;
        CC_CREATE(int7, 5, int4);
        CC_SETPOSITION(int15, (int3 - 1), 0, 0);
        CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
        CC_SETGRAPHIC(18269 as graphic);
        int4 = (int4 + 1);
        CC_CREATE(int7, 5, int4);
        CC_SETSIZE(int12, int13, 0, 0);
        CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
        CC_SETOBJECT(int8, -1);
        int4 = (int4 + 1);
        int15 = (int15 + ((int12 + 1) + int17));
        CC_CREATE(int7, 4, int4);
        CC_SETPOSITION(int15, int3, 0, 0);
        CC_SETTEXT(OC_NAME(int8));
        CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
        int16 = MAX(int13, script7593(CC_GETTEXT(), ((int2 - int15) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
        CC_SETSIZE((int15 + 4), int16, 1, 0);
        CC_SETTEXTFONT(int19);
        if ((int11 == 0)) {
            CC_SETCOLOUR(15413039);
        } else {
            CC_SETCOLOUR(16777215);
        };
        int4 = (int4 + 1);
        int3 = (int3 + (int16 + 8));
        int12 = 35;
        int13 = 35;
        int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
        CC_CREATE(int7, 4, int4);
        CC_SETTEXTFONT(29 as fontmetrics);
        CC_SETTEXT("Rewards");
        CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
        CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
        int15 = ((int12 + 1) + int17);
        CC_SETPOSITION(int15, int3, 0, 0);
        if ((int11 == 0)) {
            CC_SETCOLOUR(15413039);
        } else {
            CC_SETCOLOUR(16777215);
        };
        int4 = (int4 + 1);
        int3 = (int3 + (enum_getvalue(25, 0, 8549, 29) + 5));
        int12 = 30;
        int13 = 30;
        int17 = 5;
        int27 = DB_GETFIELDCOUNT(int0, 217296);
        int28 = 0;
        int29 = -1;
        while ((int28 < int27)) {
            int29 = dbrow_getfield(int0, 217296, int28);
            CC_CREATE(int7, 5, int4);
            CC_SETPOSITION(int15, (int3 - 1), 0, 0);
            CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
            CC_SETGRAPHIC(18269 as graphic);
            int4 = (int4 + 1);
            CC_CREATE(int7, 5, int4);
            CC_SETSIZE(int12, int13, 0, 0);
            CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
            CC_SETOBJECT(int29, -1);
            int4 = (int4 + 1);
            CC_CREATE(int7, 4, int4);
            CC_SETPOSITION((((int15 + int12) + 1) + int17), int3, 0, 0);
            CC_SETTEXT(OC_NAME(int29));
            CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
            int16 = MAX(int13, script7593(CC_GETTEXT(), (((((int2 - int15) - int12) - 1) - int17) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
            CC_SETSIZE(((((int15 + int12) + 1) + int17) + 4), int16, 1, 0);
            CC_SETTEXTFONT(int19);
            if ((int11 == 0)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(16777215);
            };
            int4 = (int4 + 1);
            int3 = (int3 + (int16 + 8));
            int25 = int3;
            int28 = (int28 + 1);
        };
        int12 = 35;
        int13 = 35;
        int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
        int15 = 4;
        int3 = int24;
        CC_CREATE(int7, 5, int4);
        CC_SETPOSITION(int15, (int3 - 1), 0, 0);
        CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
        CC_SETGRAPHIC(18269 as graphic);
        int4 = (int4 + 1);
        CC_CREATE(int7, 5, int4);
        CC_SETPOSITION(int15, int3, 0, 0);
        CC_SETSIZE(int12, int13, 0, 0);
        CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 23));
        int4 = (int4 + 1);
        CC_CREATE(int7, 4, int4);
        CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
        CC_SETTEXT(`Lvl ${inttostring(int9, 10)}`);
        CC_SETTEXTALIGN(1, 1, 0);
        CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
        CC_SETTEXTFONT(int19);
        if ((int11 == 0)) {
            CC_SETCOLOUR(15413039);
        } else {
            CC_SETCOLOUR(16777215);
        };
        int4 = (int4 + 1);
        int3 = ((((int24 + int13) + enum_getvalue(25, 0, 8549, int19)) + 8) + 2);
        CC_CREATE(int7, 5, int4);
        CC_SETPOSITION(int15, (int3 - 1), 0, 0);
        CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
        CC_SETGRAPHIC(18269 as graphic);
        int4 = (int4 + 1);
        CC_CREATE(int7, 5, int4);
        CC_SETPOSITION(int15, int3, 0, 0);
        CC_SETSIZE(int12, int13, 0, 0);
        CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 20));
        int4 = (int4 + 1);
        CC_CREATE(int7, 4, int4);
        CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
        CC_SETTEXT(`Lvl ${inttostring(int10, 10)}`);
        CC_SETTEXTALIGN(1, 1, 0);
        CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
        CC_SETTEXTFONT(int19);
        if ((int11 == 0)) {
            CC_SETCOLOUR(15413039);
        } else {
            CC_SETCOLOUR(16777215);
        };
        int4 = (int4 + 1);
        int3 = (int3 + (((int13 + enum_getvalue(25, 0, 8549, int19)) + 8) + 2));
        int3 = MAX(int3, int25);
        CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
        stack(int3);
        stack(int4);
        return;
    };
    int21 = int20;
    if ((STRING_LENGTH(string1) > 0)) {
        int20 = 0;
        CC_CREATE[1](int7, 3, int4);
        CC_SETPOSITION[1](0, int3, 0, 0);
        CC_SETFILL[1](1);
        if ((int5 == 1)) {
            CC_SETCOLOUR[1](3024933);
        } else {
            CC_SETCOLOUR[1](2367774);
        };
        int5 = MODULO((int5 + 1), 2);
        int4 = (int4 + 1);
        int3 = (int3 + 8);
        CC_CREATE(int7, 4, int4);
        CC_SETPOSITION(4, int3, 0, 0);
        CC_SETTEXT("Requirements:");
        CC_SETSIZE((2 * 4), script7593(CC_GETTEXT(), (int2 - (2 * 4)), int18, 0), 1, 0);
        CC_SETTEXTFONT(int18);
        if ((MAP_MEMBERS() == 0)) {
            if ((int1 == 1)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(script10495(3));
            };
        } else {
            CC_SETCOLOUR(script10495(3));
        };
        CC_SETTEXTALIGN(0, 1, 0);
        int4 = (int4 + 1);
        int3 = ((int3 + CC_GETHEIGHT()) + 8);
        int12 = 16;
        int13 = 16;
        int15 = ((4 + int12) + 4);
        while ((int20 < int21)) {
            if ((int20 < 4)) {
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(4, int3, 0, 0);
                CC_SETSIZE(int12, int13, 0, 0);
                if ((int20 == 3)) {
                    if ((int21 > 4)) {
                        CC_SETGRAPHIC(18944 as graphic);
                    } else {
                        CC_SETGRAPHIC(21342 as graphic);
                    };
                } else {
                    CC_SETGRAPHIC(21342 as graphic);
                };
                int4 = (int4 + 1);
                CC_CREATE(int7, 4, int4);
                CC_SETPOSITION(int15, int3, 0, 0);
                CC_SETTEXT(SUBSTRING(string1, push_array(int20), push_array[1](int20)));
                int16 = script7593(CC_GETTEXT(), ((int2 - int15) - 4), int19, 0);
                if ((int16 < int13)) {
                    int16 = int13;
                    CC_SETTEXTALIGN(0, 1, 0);
                } else {
                    CC_SETTEXTALIGN(0, 0, 0);
                };
                CC_SETSIZE((int15 + 4), int16, 1, 0);
                CC_SETTEXTFONT(int19);
                if ((MAP_MEMBERS() == 0)) {
                    if ((int1 == 1)) {
                        CC_SETCOLOUR(15413039);
                    } else {
                        CC_SETCOLOUR(16777215);
                    };
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = ((int3 + CC_GETHEIGHT()) + 2);
                int20 = (int20 + 1);
            };
            int3 = (int3 + 8);
            CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
            int12 = 50;
            int13 = 50;
            int23 = -1;
            int24 = 0;
            int25 = 0;
            int26 = 0;
            CC_CREATE[1](int7, 3, int4);
            CC_SETPOSITION[1](0, int3, 0, 0);
            CC_SETFILL[1](1);
            if ((int5 == 1)) {
                CC_SETCOLOUR[1](3024933);
            } else {
                CC_SETCOLOUR[1](2367774);
            };
            int5 = MODULO((int5 + 1), 2);
            int4 = (int4 + 1);
            int12 = 35;
            int13 = 35;
            int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
            CC_CREATE(int7, 4, int4);
            CC_SETTEXTFONT(29 as fontmetrics);
            CC_SETTEXT("Bait");
            CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
            CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
            int15 = ((int12 + 1) + int17);
            int24 = (int3 + 2);
            if ((CC_GETHEIGHT() <= 15)) {
                int3 = int24;
            };
            CC_SETPOSITION(int15, int3, 0, 0);
            if ((int11 == 0)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(16777215);
            };
            int4 = (int4 + 1);
            int3 = ((int24 + enum_getvalue(25, 0, 8549, 29)) + 5);
            int12 = 30;
            int13 = 30;
            int17 = 5;
            CC_CREATE(int7, 5, int4);
            CC_SETPOSITION(int15, (int3 - 1), 0, 0);
            CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
            CC_SETGRAPHIC(18269 as graphic);
            int4 = (int4 + 1);
            CC_CREATE(int7, 5, int4);
            CC_SETSIZE(int12, int13, 0, 0);
            CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
            CC_SETOBJECT(int8, -1);
            int4 = (int4 + 1);
            int15 = (int15 + ((int12 + 1) + int17));
            CC_CREATE(int7, 4, int4);
            CC_SETPOSITION(int15, int3, 0, 0);
            CC_SETTEXT(OC_NAME(int8));
            CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
            int16 = MAX(int13, script7593(CC_GETTEXT(), ((int2 - int15) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
            CC_SETSIZE((int15 + 4), int16, 1, 0);
            CC_SETTEXTFONT(int19);
            if ((int11 == 0)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(16777215);
            };
            int4 = (int4 + 1);
            int3 = (int3 + (int16 + 8));
            int12 = 35;
            int13 = 35;
            int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
            CC_CREATE(int7, 4, int4);
            CC_SETTEXTFONT(29 as fontmetrics);
            CC_SETTEXT("Rewards");
            CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
            CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
            int15 = ((int12 + 1) + int17);
            CC_SETPOSITION(int15, int3, 0, 0);
            if ((int11 == 0)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(16777215);
            };
            int4 = (int4 + 1);
            int3 = (int3 + (enum_getvalue(25, 0, 8549, 29) + 5));
            int12 = 30;
            int13 = 30;
            int17 = 5;
            int27 = DB_GETFIELDCOUNT(int0, 217296);
            int28 = 0;
            int29 = -1;
            while ((int28 < int27)) {
                int29 = dbrow_getfield(int0, 217296, int28);
                CC_CREATE(int7, 5, int4);
                CC_SETPOSITION(int15, (int3 - 1), 0, 0);
                CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
                CC_SETGRAPHIC(18269 as graphic);
                int4 = (int4 + 1);
                CC_CREATE(int7, 5, int4);
                CC_SETSIZE(int12, int13, 0, 0);
                CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
                CC_SETOBJECT(int29, -1);
                int4 = (int4 + 1);
                CC_CREATE(int7, 4, int4);
                CC_SETPOSITION((((int15 + int12) + 1) + int17), int3, 0, 0);
                CC_SETTEXT(OC_NAME(int29));
                CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
                int16 = MAX(int13, script7593(CC_GETTEXT(), (((((int2 - int15) - int12) - 1) - int17) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
                CC_SETSIZE(((((int15 + int12) + 1) + int17) + 4), int16, 1, 0);
                CC_SETTEXTFONT(int19);
                if ((int11 == 0)) {
                    CC_SETCOLOUR(15413039);
                } else {
                    CC_SETCOLOUR(16777215);
                };
                int4 = (int4 + 1);
                int3 = (int3 + (int16 + 8));
                int25 = int3;
                int28 = (int28 + 1);
            };
            int12 = 35;
            int13 = 35;
            int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
            int15 = 4;
            int3 = int24;
            CC_CREATE(int7, 5, int4);
            CC_SETPOSITION(int15, (int3 - 1), 0, 0);
            CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
            CC_SETGRAPHIC(18269 as graphic);
            int4 = (int4 + 1);
            CC_CREATE(int7, 5, int4);
            CC_SETPOSITION(int15, int3, 0, 0);
            CC_SETSIZE(int12, int13, 0, 0);
            CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 23));
            int4 = (int4 + 1);
            CC_CREATE(int7, 4, int4);
            CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
            CC_SETTEXT(`Lvl ${inttostring(int9, 10)}`);
            CC_SETTEXTALIGN(1, 1, 0);
            CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
            CC_SETTEXTFONT(int19);
            if ((int11 == 0)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(16777215);
            };
            int4 = (int4 + 1);
            int3 = ((((int24 + int13) + enum_getvalue(25, 0, 8549, int19)) + 8) + 2);
            CC_CREATE(int7, 5, int4);
            CC_SETPOSITION(int15, (int3 - 1), 0, 0);
            CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
            CC_SETGRAPHIC(18269 as graphic);
            int4 = (int4 + 1);
            CC_CREATE(int7, 5, int4);
            CC_SETPOSITION(int15, int3, 0, 0);
            CC_SETSIZE(int12, int13, 0, 0);
            CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 20));
            int4 = (int4 + 1);
            CC_CREATE(int7, 4, int4);
            CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
            CC_SETTEXT(`Lvl ${inttostring(int10, 10)}`);
            CC_SETTEXTALIGN(1, 1, 0);
            CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
            CC_SETTEXTFONT(int19);
            if ((int11 == 0)) {
                CC_SETCOLOUR(15413039);
            } else {
                CC_SETCOLOUR(16777215);
            };
            int4 = (int4 + 1);
            int3 = (int3 + (((int13 + enum_getvalue(25, 0, 8549, int19)) + 8) + 2));
            int3 = MAX(int3, int25);
            CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
            stack(int3);
            stack(int4);
            return;
        };
        int3 = (int3 + 8);
        CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
    };
    int12 = 50;
    int13 = 50;
    int23 = -1;
    int24 = 0;
    int25 = 0;
    int26 = 0;
    CC_CREATE[1](int7, 3, int4);
    CC_SETPOSITION[1](0, int3, 0, 0);
    CC_SETFILL[1](1);
    if ((int5 == 1)) {
        CC_SETCOLOUR[1](3024933);
    } else {
        CC_SETCOLOUR[1](2367774);
    };
    int5 = MODULO((int5 + 1), 2);
    int4 = (int4 + 1);
    int12 = 35;
    int13 = 35;
    int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
    CC_CREATE(int7, 4, int4);
    CC_SETTEXTFONT(29 as fontmetrics);
    CC_SETTEXT("Bait");
    CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
    CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
    int15 = ((int12 + 1) + int17);
    int24 = (int3 + 2);
    if ((CC_GETHEIGHT() <= 15)) {
        int3 = int24;
    };
    CC_SETPOSITION(int15, int3, 0, 0);
    if ((int11 == 0)) {
        CC_SETCOLOUR(15413039);
    } else {
        CC_SETCOLOUR(16777215);
    };
    int4 = (int4 + 1);
    int3 = ((int24 + enum_getvalue(25, 0, 8549, 29)) + 5);
    int12 = 30;
    int13 = 30;
    int17 = 5;
    CC_CREATE(int7, 5, int4);
    CC_SETPOSITION(int15, (int3 - 1), 0, 0);
    CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
    CC_SETGRAPHIC(18269 as graphic);
    int4 = (int4 + 1);
    CC_CREATE(int7, 5, int4);
    CC_SETSIZE(int12, int13, 0, 0);
    CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
    CC_SETOBJECT(int8, -1);
    int4 = (int4 + 1);
    int15 = (int15 + ((int12 + 1) + int17));
    CC_CREATE(int7, 4, int4);
    CC_SETPOSITION(int15, int3, 0, 0);
    CC_SETTEXT(OC_NAME(int8));
    CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
    int16 = MAX(int13, script7593(CC_GETTEXT(), ((int2 - int15) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
    CC_SETSIZE((int15 + 4), int16, 1, 0);
    CC_SETTEXTFONT(int19);
    if ((int11 == 0)) {
        CC_SETCOLOUR(15413039);
    } else {
        CC_SETCOLOUR(16777215);
    };
    int4 = (int4 + 1);
    int3 = (int3 + (int16 + 8));
    int12 = 35;
    int13 = 35;
    int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
    CC_CREATE(int7, 4, int4);
    CC_SETTEXTFONT(29 as fontmetrics);
    CC_SETTEXT("Rewards");
    CC_SETSIZE(int14, script7593(CC_GETTEXT(), int14, 29, enum_getvalue(25, 0, 8549, 29)), 0, 0);
    CC_SETTEXTALIGN(0, 0, enum_getvalue(25, 0, 8549, 29));
    int15 = ((int12 + 1) + int17);
    CC_SETPOSITION(int15, int3, 0, 0);
    if ((int11 == 0)) {
        CC_SETCOLOUR(15413039);
    } else {
        CC_SETCOLOUR(16777215);
    };
    int4 = (int4 + 1);
    int3 = (int3 + (enum_getvalue(25, 0, 8549, 29) + 5));
    int12 = 30;
    int13 = 30;
    int17 = 5;
    int27 = DB_GETFIELDCOUNT(int0, 217296);
    int28 = 0;
    int29 = -1;
    while ((int28 < int27)) {
        int29 = dbrow_getfield(int0, 217296, int28);
        CC_CREATE(int7, 5, int4);
        CC_SETPOSITION(int15, (int3 - 1), 0, 0);
        CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
        CC_SETGRAPHIC(18269 as graphic);
        int4 = (int4 + 1);
        CC_CREATE(int7, 5, int4);
        CC_SETSIZE(int12, int13, 0, 0);
        CC_SETPOSITION((int15 + 2), (int3 + 1), 0, 0);
        CC_SETOBJECT(int29, -1);
        int4 = (int4 + 1);
        CC_CREATE(int7, 4, int4);
        CC_SETPOSITION((((int15 + int12) + 1) + int17), int3, 0, 0);
        CC_SETTEXT(OC_NAME(int29));
        CC_SETTEXTALIGN(0, 1, enum_getvalue(25, 0, 8549, int19));
        int16 = MAX(int13, script7593(CC_GETTEXT(), (((((int2 - int15) - int12) - 1) - int17) - 4), int19, enum_getvalue(25, 0, 8549, int19)));
        CC_SETSIZE(((((int15 + int12) + 1) + int17) + 4), int16, 1, 0);
        CC_SETTEXTFONT(int19);
        if ((int11 == 0)) {
            CC_SETCOLOUR(15413039);
        } else {
            CC_SETCOLOUR(16777215);
        };
        int4 = (int4 + 1);
        int3 = (int3 + (int16 + 8));
        int25 = int3;
        int28 = (int28 + 1);
    };
    int12 = 35;
    int13 = 35;
    int17 = (((int2 - (2 * 4)) - (4 * (int12 + 1))) / 3);
    int15 = 4;
    int3 = int24;
    CC_CREATE(int7, 5, int4);
    CC_SETPOSITION(int15, (int3 - 1), 0, 0);
    CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
    CC_SETGRAPHIC(18269 as graphic);
    int4 = (int4 + 1);
    CC_CREATE(int7, 5, int4);
    CC_SETPOSITION(int15, int3, 0, 0);
    CC_SETSIZE(int12, int13, 0, 0);
    CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 23));
    int4 = (int4 + 1);
    CC_CREATE(int7, 4, int4);
    CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
    CC_SETTEXT(`Lvl ${inttostring(int9, 10)}`);
    CC_SETTEXTALIGN(1, 1, 0);
    CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
    CC_SETTEXTFONT(int19);
    if ((int11 == 0)) {
        CC_SETCOLOUR(15413039);
    } else {
        CC_SETCOLOUR(16777215);
    };
    int4 = (int4 + 1);
    int3 = ((((int24 + int13) + enum_getvalue(25, 0, 8549, int19)) + 8) + 2);
    CC_CREATE(int7, 5, int4);
    CC_SETPOSITION(int15, (int3 - 1), 0, 0);
    CC_SETSIZE((int12 + 1), (int13 + 1), 0, 0);
    CC_SETGRAPHIC(18269 as graphic);
    int4 = (int4 + 1);
    CC_CREATE(int7, 5, int4);
    CC_SETPOSITION(int15, int3, 0, 0);
    CC_SETSIZE(int12, int13, 0, 0);
    CC_SETGRAPHIC(enum_getvalue(0, 23, 8548, 20));
    int4 = (int4 + 1);
    CC_CREATE(int7, 4, int4);
    CC_SETPOSITION(int15, ((int3 + int13) + 2), 0, 0);
    CC_SETTEXT(`Lvl ${inttostring(int10, 10)}`);
    CC_SETTEXTALIGN(1, 1, 0);
    CC_SETSIZE((int12 + 1), enum_getvalue(25, 0, 8549, int19), 0, 0);
    CC_SETTEXTFONT(int19);
    if ((int11 == 0)) {
        CC_SETCOLOUR(15413039);
    } else {
        CC_SETCOLOUR(16777215);
    };
    int4 = (int4 + 1);
    int3 = (int3 + (((int13 + enum_getvalue(25, 0, 8549, int19)) + 8) + 2));
    int3 = MAX(int3, int25);
    CC_SETSIZE[1](0, ((int3 - 2) - CC_GETY[1]()), 1, 0);
    stack(int3);
    stack(int4);
    return;
}