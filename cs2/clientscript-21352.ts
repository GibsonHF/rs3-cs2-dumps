//
function script21352(): void {
    var int8 = 57016328;
    var int9 = 0;
    var int10 = 0;
    var int11 = 0;
    var int12 = 0;
    var int13 = 0;
    var int14 = 0;
    var string1 = "";
    script3811();
    var int15 = [];
    var int16 = 1;
    var int17 = 0;
    var int18 = 0;
    var int19 = int5;
    var int20 = 1;
    var int21 = 16209;
    var int22 = 16210;
    var int23 = dbrow_getfield(int0, 1605729, 0);
    var int24 = dbrow_getfield(int0, 1605730, 0);
    if ((varclient_8561 == int1)) {
        int17 = 1;
        int21 = 16211;
        int23 = dbrow_getfield(int0, 1605731, 0);
    };
    stack(int15);
    stack(int0);
    int16 = script9295(int1, -1);
    if (((int2 == 0) || (int16 == 0))) {
        int18 = 1;
        int21 = 16207;
        int22 = 16207;
        int23 = dbrow_getfield(int0, 1605732, 0);
        int24 = int23;
        var int3 = 9342606;
        var int4 = 9342606;
    };
    if ((int18 == 1)) {
        int19 = 1;
        int20 = int5;
    };
    [int9, int10, int11, int12] = script17429(int0);
    var int25 = WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int0, 1605680, 0));
    var int26 = WORLDMAP_GETDISPLAYCOORD(dbrow_getfield(int0, 1605664, 0));
    if ((int7 == 1)) {
        if ((int25 == 0)) {
            if ((int9 >= int10)) {
                CC_CREATE(comp(870, 2), 4, int1);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_content
                CC_SETOP(1, "Node");
                CC_TRIGGEROP(1);
            } else if (((int26 == 0) && (int11 >= int12))) {
                CC_CREATE(comp(870, 2), 4, int1);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_content
                CC_SETOP(1, "Node");
                CC_TRIGGEROP(1);
            };
        } else if (((int26 == 0) && (int11 >= int12))) {
            CC_CREATE(comp(870, 2), 4, int1);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_content
            CC_SETOP(1, "Node");
            CC_TRIGGEROP(1);
        };
    } else if (((int26 == 0) && (int11 >= int12))) {
        CC_CREATE(comp(870, 2), 4, int1);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_content
        CC_SETOP(1, "Node");
        CC_TRIGGEROP(1);
    };
    if ((int26 == 1)) {
        int13 = 100;
        if ((int11 < int12)) {
            string1 = "You have previously completed this tier so it is still considered complete but you may complete the new nodes if you wish!<br>";
        };
    };
    if ((int25 == 1)) {
        int14 = 100;
    };
    if ((int12 > 0)) {
        int13 = MAX(int13, SCALE(int11, int12, 100));
        string1 = `${inttostring(int11, 10)} / ${inttostring(int12, 10)} golden path steps complete.`;
    };
    if ((int10 > 0)) {
        int14 = MAX(int14, SCALE(int9, int10, 100));
        if ((STRING_LENGTH(string1) > 0)) {
            string1 = `${string1}<br>`;
        };
        string1 = `${string1}${inttostring(int9, 10)} / ${inttostring(int10, 10)} optional steps complete.`;
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 1) == 1)) {
        CC_BUTTON_SETCANTOGGLE(1);
        CC_BUTTON_SETTOGGLED(int17);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 2) == 1)) {
        CC_SETGRAPHIC(int21);
        stack(21353);
        stack(-2147483645);
        stack(int1);
        stack(2);
        stack(int22);
        stack(4);
        stack(int24);
        CC_SETONMOUSEOVER("iiiiii");
        stack(21353);
        stack(-2147483645);
        stack(int1);
        stack(2);
        stack(int21);
        stack(4);
        stack(int23);
        CC_SETONMOUSELEAVE("iiiiii");
        CC_SETONMOUSEREPEAT(callback(script14732, string0, string1, -2147483645, -2147483643));
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 4) == 1)) {
        CC_SETGRAPHIC(int23);
        stack(21353);
        stack(-2147483645);
        stack(int1);
        stack(2);
        stack(int22);
        stack(4);
        stack(int24);
        CC_SETONMOUSEOVER("iiiiii");
        stack(21353);
        stack(-2147483645);
        stack(int1);
        stack(2);
        stack(int21);
        stack(4);
        stack(int23);
        CC_SETONMOUSELEAVE("iiiiii");
        CC_SETONMOUSEREPEAT(callback(script14732, string0, string1, -2147483645, -2147483643));
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 10) == 1)) {
        CC_SETSIZE(SCALE(int13, 100, 16384), 0, 2, 1);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 11) == 1)) {
        CC_SETSIZE(SCALE(int14, 100, 16384), 0, 2, 1);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 1) == 1)) {
        CC_SETHIDE(int5);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 6) == 1)) {
        CC_SETHIDE(int5);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 12) == 1)) {
        CC_SETTEXT(string0);
        CC_SETCOLOUR(int3);
        CC_SETHIDE(int5);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 5) == 1)) {
        CC_SETTEXT(`${inttostring(int13, 10)}%<br>${inttostring(int14, 10)}%`);
        CC_SETCOLOUR(int4);
        CC_SETHIDE(int19);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 9) == 1)) {
        CC_SETTEXT(`${inttostring(int13, 10)}%`);
        CC_SETCOLOUR(int4);
        CC_SETHIDE(script12585(int20));
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 16) == 1)) {
        if ((int5 == 1)) {
            CC_SETPOSITION(14, 11, 0, 0);
        } else {
            CC_SETPOSITION(14, 32, 2, 0);
        };
        CC_SETHIDE(int20);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 13) == 1)) {
        CC_SETHIDE(int6);
    };
    if ((CC_FINDBYCATEGORY(int8, int1, 15) == 1)) {
        CC_SETCOLOUR(int3);
    };
    return;
}