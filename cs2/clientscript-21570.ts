//
function script21570(): void {
    CC_CREATE[1](comp(1218, 251), 5, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
    CC_SETSIZE[1](36, 32, 0, 0);
    CC_SETPOSITION[1](6, (int1 + 6), 0, 0);
    var int4 = 0;
    if ((int2 != -1)) {
        var int3 = struct_getparam(int2, 2568);
        if ((struct_getparam(int2, 2561) == 1)) {
            int4 = 1;
        };
    };
    var int5 = script14715(int2, int3);
    var int6 = enum_getvalue(0, 17, 681 as cs2enum, script12097(int2, int3));
    var int7 = script12098(int2, int3);
    var int8 = script2553(int2, int3);
    var string0 = script12095(int2, int3);
    var int9 = struct_getparam(int2, 2569);
    if ((struct_getparam(int2, 2561) == 1)) {
        int4 = 1;
    };
    if ((int5 != -1 as obj)) {
        if ((STRING_LENGTH(string0) < 1)) {
            string0 = OC_NAME(int5);
        };
        if (((((item_getparam(int5, 2640) > 0) && (item_getparam(int5, 2640) != 62)) && (item_getparam(int5, 2641) == 0)) && (item_getparam(int5, 2640) == varclient_1753))) {
            int6 = enum_getvalue(0, 17, 681 as cs2enum, item_getparam(int5, 2640));
            if ((struct_getparam(int2, 2212) <= 0)) {
                int7 = item_getparam(int5, 2645);
            };
            if ((((((OC_MEMBERS(int5) == 1) || (item_getparam(int5, 2639) == true)) || (OC_MEMBERS(item_getparam(int5, 2655)) == 1)) || (OC_MEMBERS(item_getparam(int5, 2656)) == 1)) || (OC_MEMBERS(item_getparam(int5, 2650)) == 1))) {
                int8 = 1;
            };
        };
    };
    if ((int5 == -1 as obj)) {
        CC_SETGRAPHIC[1](script12099(int2, int3));
        CC_SETSIZE[1](32, 32, 0, 0);
        if (((struct_getparam(int9, 2793) > 0) || (struct_getparam(int9, 2799) == 6))) {
            stack(int9);
            script21768();
        };
    } else {
        CC_SETOBJECT[1](int5, -1);
        script14739(int5);
    };
    var int10 = 0;
    if (((int6 != -1 as stat) && (script11863(int6) < int7))) {
        int10 = 1;
    };
    CC_CREATE[1](comp(1218, 251), 4, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
    CC_SETPOSITION[1](42, int1, 0, 0);
    CC_SETTEXTFONT[1](28 as fontmetrics);
    CC_SETTEXTSHADOW[1](true);
    if ((int7 == 0)) {
        CC_SETTEXT[1]("");
    } else {
        CC_SETTEXT[1](inttostring(int7, 10));
    };
    CC_SETCOLOUR[1](script10495(0));
    CC_SETTEXTALIGN[1](1, 1, 13);
    CC_SETSIZE[1](26, 44, 0, 0);
    if ((int8 == 1)) {
        CC_CREATE[1](comp(1218, 251), 4, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
        CC_SETPOSITION[1](75, (int1 + 6), 0, 0);
        CC_SETSIZE[1](30, 30, 0, 0);
        script14928("Members' only");
    };
    CC_CREATE[1](comp(1218, 251), 4, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
    CC_SETPOSITION[1](109, int1, 0, 0);
    CC_SETTEXT[1](string0);
    if ((int2 != -1)) {
        stack(int2);
        script21603();
        if (BRANCH_EQUALS(1)) {
            CC_SETSIZE[1](455, 22, 0, 0);
            if ((STRINGWIDTH(string0, 28 as fontmetrics) <= 455)) {
                CC_SETTEXTFONT[1](28 as fontmetrics);
            } else {
                CC_SETTEXTFONT[1](26 as fontmetrics);
            };
            CC_SETMAXLINES[1](1);
        } else {
            CC_SETSIZE[1](455, 44, 0, 0);
            if ((PARAHEIGHT(string0, 455, 28 as fontmetrics) <= 2)) {
                CC_SETTEXTFONT[1](28 as fontmetrics);
            } else {
                CC_SETTEXTFONT[1](26 as fontmetrics);
            };
            CC_SETMAXLINES[1](2);
        };
    } else {
        CC_SETSIZE[1](455, 44, 0, 0);
        if ((PARAHEIGHT(string0, 455, 28 as fontmetrics) <= 2)) {
            CC_SETTEXTFONT[1](28 as fontmetrics);
        } else {
            CC_SETTEXTFONT[1](26 as fontmetrics);
        };
        CC_SETMAXLINES[1](2);
    };
    CC_SETTEXTSHADOW[1](true);
    if ((int10 == 1)) {
        CC_SETCOLOUR[1](script10495(5));
    } else {
        CC_SETCOLOUR[1](script10495(0));
    };
    CC_SETTEXTALIGN[1](1, 1, 12);
    stack(int2);
    script21603();
    if ((BRANCH_EQUALS(1) || (int3 != -1))) {
        stack(int1);
        stack(int2);
        script14716(int3, int10);
    };
    var int11 = 27845;
    var int12 = 27844;
    stack(int2);
    script21602();
    if ((BRANCH_EQUALS(1) || (int3 != -1))) {
        CC_CREATE[1](comp(1218, 251), 5, IF_GETNEXTSUBID(comp(1218, 251)));  // skillguide:entry_list_image_layer
        CC_SETPOSITION[1](3, (int1 + 10), 2, 0);
        CC_SETGRAPHIC[1](27844 as graphic);
        CC_SETSIZE[1](24, 24, 0, 0);
        CC_SETONMOUSEOVER[1](callback(script5336, -2147483645, -2147483643, int11));
        CC_SETONMOUSELEAVE[1](callback(script5336, -2147483645, -2147483643, int12));
    };
    if ((CC_FIND(comp(1218, 249), int0) == 1)) {  // skillguide:entry_list_content_layer
        CC_SETPOSITION(5, int1, 0, 0);
        CC_SETONTIMER(callback());
    };
    return;
}