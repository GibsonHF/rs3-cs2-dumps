//
function script4712(): void {
    var int0 = 134;
    var int1 = 70;
    var int2 = 6;
    var int3 = 0;
    var int4 = RANDOM(6);
    while ((int3 < int4)) {
        int3 = (int3 + 1);
        if ((MODULO(int3, 2) == 1)) {
            int0 = (int0 + int1);
            int1 = (int0 - int1);
            int0 = (int0 - int1);
        } else {
            int1 = (int1 + int2);
            int2 = (int1 - int2);
            int1 = (int1 - int2);
        };
    };
    IF_SETPOSITION(0, int0, 1, 2, comp(1775, 59));  // newplayer_prompt:newplayer_new_button_over_layer
    IF_SETPOSITION(0, int1, 1, 2, comp(1775, 68));  // newplayer_prompt:newplayer_return_button_over_layer
    IF_SETPOSITION(0, int2, 1, 2, comp(1775, 77));  // newplayer_prompt:newplayer_recent_button_over_layer
    return;
}