//
function script11003(int0: number, int1: number, int2: number, int3: number, int4: number, int5: number): void {
    if ((int0 == 22)) {
        var int0 = struct_getparam(int1, 2532);
    };
    IF_SETHIDE(false, comp(1311, 530));  // mtxmgt:modular_pet_buttons_slots
    IF_SETHIDE(false, comp(1311, 600));  // mtxmgt:mtx_legendary_pet_override_checkbox
    IF_SETHIDE(false, comp(1311, 605));  // mtxmgt:pet_cycle_checkbox
    IF_SETHIDE(false, comp(1311, 380));  // mtxmgt:pet_panel
    IF_SETHIDE(true, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
    IF_SETHIDE(true, comp(1311, 569));  // mtxmgt:appearance_button_juvi_icon
    IF_SETHIDE(true, comp(1311, 553));  // mtxmgt:modular_pet_set_control
    IF_SETHIDE(true, comp(1311, 545));  // mtxmgt:com_545
    if ((int0 != 1)) {
        IF_SETHIDE(true, comp(1311, 386));  // mtxmgt:pet_age_layer
        IF_SETHIDE(true, comp(1311, 383));  // mtxmgt:pet_stage
        IF_SETHIDE(true, comp(1311, 384));  // mtxmgt:dash_component
        IF_SETPOSITION(0, 0, 1, 1, comp(1311, 385));  // mtxmgt:pet_name
        IF_SETHIDE(false, comp(1311, 615));  // mtxmgt:recolour_pane_border
    } else {
        IF_SETHIDE(false, comp(1311, 383));  // mtxmgt:pet_stage
        IF_SETHIDE(false, comp(1311, 384));  // mtxmgt:dash_component
        IF_SETHIDE(false, comp(1311, 386));  // mtxmgt:pet_age_layer
        IF_SETPOSITION(((IF_GETX(comp(1311, 384) /*mtxmgt:dash_component*/) + IF_GETWIDTH(comp(1311, 384) /*mtxmgt:dash_component*/)) + 5), 0, 0, 0, comp(1311, 385) /*mtxmgt:pet_name*/);
        IF_SETHIDE(true, comp(1311, 615));  // mtxmgt:recolour_pane_border
    };
    if ((int0 != 3)) {
        if (((struct_getparam(int1, 477) == 0) || (struct_getparam(int1, 477) == -1))) {
            IF_SETHIDE(false, comp(1311, 363));  // mtxmgt:recolour_layer
        } else {
            IF_SETHIDE(true, comp(1311, 363));  // mtxmgt:recolour_layer
        };
    } else {
        IF_SETHIDE(true, comp(1311, 363));  // mtxmgt:recolour_layer
    };
    IF_SETHIDE(false, comp(1311, 592));  // mtxmgt:menagerie_click
    if (((struct_getparam(int1, 4420) == 0) || (script6488(int1) == 0))) {
        IF_SETHIDE(false, comp(1311, 594));  // mtxmgt:familiar_override_text
    } else {
        IF_SETHIDE(true, comp(1311, 594));  // mtxmgt:familiar_override_text
    };
    var int6 = 0;
    var int7 = -1;
    var int8 = 0;
    var int9 = 1;
    var int10 = 0;
    var int11 = -1 as cs2enum;
    var int12 = -1 as cs2enum;
    if ((int1 == 6865)) {
        if ((int5 == 0)) {
            IF_SETHIDE(false, comp(1311, 532));  // mtxmgt:modular_pet_armour_control
        } else {
            IF_SETHIDE(true, comp(1311, 532));  // mtxmgt:modular_pet_armour_control
        };
    } else {
        IF_SETHIDE(true, comp(1311, 532));  // mtxmgt:modular_pet_armour_control
    };
    if ((struct_getparam(int1, 3847) == 1)) {
        IF_SETHIDE(false, comp(1311, 542));  // mtxmgt:3x3_preview_layer_5
        IF_SETHIDE(false, comp(1311, 566));  // mtxmgt:appearance_button_baby_icon
    } else {
        IF_SETHIDE(true, comp(1311, 542));  // mtxmgt:3x3_preview_layer_5
        IF_SETHIDE(true, comp(1311, 566));  // mtxmgt:appearance_button_baby_icon
    };
    if (((((int0 == 2) || (int0 == 3)) || (int0 == 5)) || (int0 == 4))) {
        IF_SETHIDE(true, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
        IF_SETHIDE(false, comp(1311, 593));  // mtxmgt:familiar_override_layer
        if ((struct_getparam(int1, 7494) == 1)) {
            int11 = struct_getparam(int1, 8212);
            int12 = struct_getparam(int1, 8213);
            if ((int12 == -1 as cs2enum)) {
                return;
            };
            IF_SETHIDE(false, comp(1311, 569));  // mtxmgt:appearance_button_juvi_icon
            CC_DELETEALL(comp(1311, 570));  // mtxmgt:appearance_button_adult
            CC_DELETEALL(comp(1311, 571));  // mtxmgt:appearance_button_graphic_3
            int10 = ENUM_GETOUTPUTCOUNT(struct_getparam(int1, 8210));
            int7 = (int7 + 1);
            while ((int7 < int10)) {
                script11605(85918266, 85918267, 28749, 0, ((24 + 5) * int7), int7, 1, "Select", "Unselect", enum_getvalue(0, 36, int12, int7));
                if ((CC_FIND(comp(1311, 571), int7) == 1)) {  // mtxmgt:appearance_button_graphic_3
                    CC_SETOPCURSOR(1, 46);
                };
                if ((int11 != -1)) {
                    script4512(85918266, 24, 24, 0, ((24 + 5) * int7), enum_getvalue(0, 23, int11, int7));
                } else {
                    script152(85918266, 24, 24, 0, ((24 + 5) * int7), 26, inttostring((int7 + 1), 10), 16777215);
                    CC_SETTEXTALIGN(1, 1, 0);
                };
            };
        } else if ((struct_getparam(int1, 3847) == 1)) {
            script3836(int1, int2, int3, int4);
        };
    } else if ((int0 == 1)) {
        if ((struct_getparam(int1, 8705) == 0)) {
            IF_SETHIDE(false, comp(1311, 572));  // mtxmgt:appearance_button_adult_icon
        };
        if (((script6488(int1) == 0) || (script11005(int1) == 24000))) {
            IF_SETHIDE(false, comp(1311, 593));  // mtxmgt:familiar_override_layer
        } else {
            IF_SETHIDE(true, comp(1311, 593));  // mtxmgt:familiar_override_layer
        };
        if ((script6488(int1) == 1)) {
            IF_SETHIDE(false, comp(1311, 386));  // mtxmgt:pet_age_layer
        } else {
            IF_SETHIDE(true, comp(1311, 386));  // mtxmgt:pet_age_layer
        };
    };
    return;
}