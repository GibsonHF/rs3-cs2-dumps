//
function script19714(int0: number, int1: number, int2: number, int3: number): void {
    var int5 = ENUM_GETOUTPUTCOUNT(int4);
    if ((int0 == 5)) {
        if ((int1 == 1)) {
            int5 = 3;
        } else if ((int0 == 2)) {
            int5 = script20666(int2);
            if ((int5 <= 0)) {
                return;
            };
        } else if ((int5 <= 1)) {
            return;
        };
    } else if ((int0 == 2)) {
        int5 = script20666(int2);
        if ((int5 <= 0)) {
            return;
        };
    } else if ((int5 <= 1)) {
        return;
    };
    var int6 = -1;
    var string0 = inttostring((int6 + 1), 10);
    var int7 = -1;
    var int8 = 0;
    int6 = (int6 + 1);
    while ((int6 < int5)) {
        script15938(97976345, int6, 0, 0, 0, 1, 1, 25, 25, 0, 0);
        stack(int2);
        stack(int0);
        string0 = script20665(int1, int6);
        script7858(int6, 1, 0, 0, 1, 1, 0, 0, 1, 1, 4479, string0);
        CC_BUTTON_SETCANTOGGLE(1);
        if ((int6 == 0)) {
            CC_BUTTON_SETTOGGLED(true);
        };
        CC_SETOP(1, "Select");
        CC_SETONOP(callback(script19716, int0, int1, int2, int3, int6, int5));
        script5692(int0, int1, int6);
        [int7, int8] = [];
        if ((int7 != -1)) {
            script7918(int6, 2, int8, 0, 1, 1, 2, 2, 1, 1, int7);
        };
    };
    if ((struct_getparam(int2, 1331) == 1)) {
        IF_SETPOSITION(1, 35, 0, 0, comp(1495, 25));  // marketplace_preview:variant_buttons_layer
    };
    IF_SETHIDE(false, comp(1495, 25));  // marketplace_preview:variant_buttons_layer
    return;
}