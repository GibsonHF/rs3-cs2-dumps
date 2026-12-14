//
function script18751(int0: number, int1: number, string0: string): string {
    IF_SETHIDE(false, comp(1495, 39));  // marketplace_preview:purchase_panel
    IF_SETHIDE(false, comp(1495, 2));  // marketplace_preview:background
    IF_SETHIDE(true, comp(1495, 45));  // marketplace_preview:gifting_panel
    CC_DELETEALL(int8);
    var int13 = 0;
    var int14 = 0;
    var int15 = -1;
    if ((int0 == 0)) {
        if ((int1 != 1)) {
            stack(int8);
            stack("Claim");
            script19419();
        } else {
            int13 = PARAWIDTH("Buy", IF_GETWIDTH(int8), 56 as fontmetrics);
            script2995(int8, IF_GETNEXTSUBID(int8), 0, -1, 0, 1, int13, 0, 0, 1, -1, "Buy");
            CC_SETTEXTFONT(56 as fontmetrics);
            CC_SETCOLOUR(3616030);
            CC_SETTEXTALIGN(1, 1, 0);
            int14 = (int14 + int13);
            int15 = script20620(int1);
            if ((int15 != -1)) {
                script2994(int8, IF_GETNEXTSUBID(int8), (int14 + 2), 0, 0, 1, 24, 24, 0, 0, int15);
                int14 = (int14 + (24 + 2));
            };
            if ((STRING_LENGTH(string1) > 0)) {
                var string1 = `<str=372D1E>${string1}</str>`;
                int13 = PARAWIDTH(string1, IF_GETWIDTH(int8), 56 as fontmetrics);
                script2995(int8, IF_GETNEXTSUBID(int8), (int14 + 2), -1, 0, 1, int13, 0, 0, 1, -1, string1);
                CC_SETTEXTFONT(56 as fontmetrics);
                if (((int3 == 0) || (int4 == 0))) {
                    CC_SETCOLOUR(4601631);
                } else {
                    CC_SETCOLOUR(7492897);
                };
                CC_SETTEXTALIGN(1, 1, 0);
                int14 = (int14 + (int13 + 2));
            };
            if ((STRING_LENGTH(string0) == 0)) {
                var string0 = script20466(int0, int2, int1);
            };
            if ((STRING_LENGTH(string0) > 0)) {
                int13 = PARAWIDTH(string0, IF_GETWIDTH(int8), 56 as fontmetrics);
                script2995(int8, IF_GETNEXTSUBID(int8), (int14 + 2), -1, 0, 1, int13, 0, 0, 1, -1, string0);
                CC_SETTEXTFONT(56 as fontmetrics);
                CC_SETCOLOUR(3616030);
                CC_SETTEXTALIGN(1, 1, 0);
                int14 = (int14 + (int13 + 2));
            };
            IF_SETSIZE(int14, 0, 0, 1, int8);
            IF_SETTEXT(script20609(int0, int1), int9);
            if ((STRING_LENGTH(string2) > 0)) {
                IF_SETTEXT(string2, int11);
                IF_SETHIDE(false, int10);
            };
        };
    } else {
        int13 = PARAWIDTH("Buy", IF_GETWIDTH(int8), 56 as fontmetrics);
        script2995(int8, IF_GETNEXTSUBID(int8), 0, -1, 0, 1, int13, 0, 0, 1, -1, "Buy");
        CC_SETTEXTFONT(56 as fontmetrics);
        CC_SETCOLOUR(3616030);
        CC_SETTEXTALIGN(1, 1, 0);
        int14 = (int14 + int13);
        int15 = script20620(int1);
        if ((int15 != -1)) {
            script2994(int8, IF_GETNEXTSUBID(int8), (int14 + 2), 0, 0, 1, 24, 24, 0, 0, int15);
            int14 = (int14 + (24 + 2));
        };
        if ((STRING_LENGTH(string1) > 0)) {
            string1 = `<str=372D1E>${string1}</str>`;
            int13 = PARAWIDTH(string1, IF_GETWIDTH(int8), 56 as fontmetrics);
            script2995(int8, IF_GETNEXTSUBID(int8), (int14 + 2), -1, 0, 1, int13, 0, 0, 1, -1, string1);
            CC_SETTEXTFONT(56 as fontmetrics);
            if (((int3 == 0) || (int4 == 0))) {
                CC_SETCOLOUR(4601631);
            } else {
                CC_SETCOLOUR(7492897);
            };
            CC_SETTEXTALIGN(1, 1, 0);
            int14 = (int14 + (int13 + 2));
        };
        if ((STRING_LENGTH(string0) == 0)) {
            string0 = script20466(int0, int2, int1);
        };
        if ((STRING_LENGTH(string0) > 0)) {
            int13 = PARAWIDTH(string0, IF_GETWIDTH(int8), 56 as fontmetrics);
            script2995(int8, IF_GETNEXTSUBID(int8), (int14 + 2), -1, 0, 1, int13, 0, 0, 1, -1, string0);
            CC_SETTEXTFONT(56 as fontmetrics);
            CC_SETCOLOUR(3616030);
            CC_SETTEXTALIGN(1, 1, 0);
            int14 = (int14 + (int13 + 2));
        };
        IF_SETSIZE(int14, 0, 0, 1, int8);
        IF_SETTEXT(script20609(int0, int1), int9);
        if ((STRING_LENGTH(string2) > 0)) {
            IF_SETTEXT(string2, int11);
            IF_SETHIDE(false, int10);
        };
    };
    if ((int6 == 1)) {
        IF_SETHIDE(false, comp(1495, 42));  // marketplace_preview:gift_button_layer
        if ((int7 == 0)) {
            IF_SETENABLED(false, comp(1495, 58));  // marketplace_preview:gift_button
        };
    };
    if (((int3 == 0) || (int4 == 0))) {
        IF_SETENABLED(false, int12);
        if ((int5 == 1)) {
            IF_SETTEXT("<sprite=17057><col=60B33F>Owned</col>", comp(1495, 59));  // marketplace_preview:owned_text
            IF_SETHIDE(false, comp(1495, 59));  // marketplace_preview:owned_text
            IF_SETPOSITION(0, 20, 1, 0, comp(1495, 40));  // marketplace_preview:purchase_container
        };
    };
    return;
}