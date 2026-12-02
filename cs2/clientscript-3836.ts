//
function script3836(int0: number, int1: number, int2: number, int3: number): void {
    var int4 = 0;
    var int5 = -1;
    var int6 = 0;
    var int7 = 5;
    CC_DELETEALL(comp(1311, 543));  // mtxmgt:com_543
    CC_DELETEALL(comp(1311, 544));  // mtxmgt:com_544
    IF_SETHIDE(false, comp(1311, 569));  // mtxmgt:appearance_button_juvi_icon
    CC_DELETEALL(comp(1311, 570));  // mtxmgt:appearance_button_adult
    CC_DELETEALL(comp(1311, 571));  // mtxmgt:appearance_button_graphic_3
    IF_SETHIDE(true, comp(1311, 553));  // mtxmgt:modular_pet_set_control
    IF_SETHIDE(true, comp(1311, 545));  // mtxmgt:com_545
    CC_DELETEALL(comp(1311, 564));  // mtxmgt:appearance_button_baby
    CC_DELETEALL(comp(1311, 565));  // mtxmgt:appearance_button_graphic_1
    varclient_6784 = 0;
    script13325(int0, int1, int3);
    if ((int1 > 0)) {
        script13630(int0, (int1 - 1), int2, int3);
    };
    return;
}