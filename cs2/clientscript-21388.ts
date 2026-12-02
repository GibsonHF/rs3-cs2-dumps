//
function script21388(): void {
    var int5 = (int5 + 1);
    var int6 = (int1 + (((int3 - int1) * int5) / 20));
    var int7 = (int2 + (((int4 - int2) * int5) / 20));
    IF_SETSCROLLPOS(int6, int7, comp(870, 16));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_border
    stack(57016337);
    stack(57016336);
    script21526();
    var int8 = 0;
    if ((int5 >= 20)) {
        script21382();
        int8 = [];
        if ((varbitclient_14908 < int8)) {
            varbitclient_14911 = 2;
            stack(21389);
            stack(int0);
            IF_SETONTIMER("i", 57016337);
        } else {
            IF_SETONTIMER(callback(), comp(870, 17));  // trh56_dragon_pendant_metalic_abilities:mainmodal_window_close_button
        };
        return;
    };
    stack(21388);
    stack(int0);
    stack(int1);
    stack(int2);
    stack(int3);
    stack(int4);
    stack(int5);
    IF_SETONTIMER("iiiiii", 57016337);
    return;
}