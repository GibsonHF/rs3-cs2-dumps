//
function script21370(): void {
    var int9 = comp(870, 16);  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    var int10 = 57016330;
    var int4 = (int4 + 1);
    IF_SETPOSITION((int0 + (((int2 - int0) / int5) * int4)), (int1 + (((int3 - int1) / int5) * int4)), 0, 0, int9);
    if ((int4 == int5)) {
        if ((int7 == 1)) {
            stack(int6);
            stack(4);
            script21346();
            int4 = 0;
            if ((int8 == 1)) {
                var int3 = 0;
                var int1 = (0 - IF_GETHEIGHT(int9));
            } else {
                int3 = 0;
                int1 = IF_GETHEIGHT(int9);
            };
            stack(21370);
            stack(int0);
            stack(int1);
            stack(int2);
            stack(int3);
            stack(int4);
            stack(int5);
            stack(int6);
            stack(0);
            stack(int8);
            IF_SETONTIMER("iiiiiiiii", int10);
        } else {
            IF_SETPOSITION(int2, int3, 0, 0, int9);
            IF_SETONTIMER(callback(), int10);
            varclient_8560 = 0;
            script3811();
            stack(0);
            script21351();
        };
    } else {
        stack(21370);
        stack(int0);
        stack(int1);
        stack(int2);
        stack(int3);
        stack(int4);
        stack(int5);
        stack(int6);
        stack(int7);
        stack(int8);
        IF_SETONTIMER("iiiiiiiii", int10);
    };
    return;
}