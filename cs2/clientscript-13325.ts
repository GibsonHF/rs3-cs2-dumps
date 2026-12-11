//
function script13325(int0: number, int1: number, int2: number): void {
    CC_DELETEALL(comp(1311, 543));  // mtxmgt:modular_pet_armour_build
    CC_DELETEALL(comp(1311, 544));  // mtxmgt:modular_pet_armour_control
    IF_SETHIDE(false, comp(1311, 542));  // mtxmgt:modular_pet_buttons_slots
    var int3 = IF_GETNEXTSUBID(comp(1311, 542));  // mtxmgt:modular_pet_buttons_slots
    var int4 = 1;
    var int5 = 1;
    var int6 = 0;
    var int7 = 1;
    var int8 = 5;
    while ((int5 <= 7)) {
        IF_SETHIDE(true, script13631(int5));
        int5 = (int5 + 1);
    };
    int5 = 1;
    while ((int5 <= struct_getparam(int0, 3850))) {
        if ((int1 == int5)) {
            IF_SETHIDE(false, script13631(int5));
            int4 = 4;
        } else {
            int4 = 1;
        };
        int3 = script11605(85918239, 85918240, 28222, 0, int8, int3, int4, "Select", "Unselect", script2412(int5, int0));
        if ((CC_FIND(comp(1311, 544), int5) == 1)) {  // mtxmgt:modular_pet_armour_control
            CC_SETOPCURSOR(1, 46);
        };
        script4512(85918239, (30 - (2 * 2)), (30 - (2 * 2)), 2, (int8 + 2), script2679(int0, int5));
        int7 = (int7 + 1);
        int8 = (int8 + (30 + 4));
        int5 = (int5 + 1);
        int6 = (int6 + 1);
    };
    CC_DELETEALL(comp(1311, 567));  // mtxmgt:modular_pet_texture_build
    CC_DELETEALL(comp(1311, 568));  // mtxmgt:modular_pet_texture_control
    if ((struct_getparam(int0, 3849) > 1)) {
        IF_SETHIDE(false, comp(1311, 566));  // mtxmgt:modular_pet_buttons_texture
        int3 = IF_GETNEXTSUBID(comp(1311, 566));  // mtxmgt:modular_pet_buttons_texture
        int8 = 5;
        int5 = 1;
        while ((int5 <= struct_getparam(int0, 3849))) {
            if ((int2 == int5)) {
                int4 = 4;
            } else {
                int4 = 1;
            };
            stack(85918263);
            stack(85918264);
            stack(28222);
            stack(0);
            stack(int8);
            stack(int3);
            int3 = (int3 + 1);
            script11605(int4, "Select", "Unselect", script2431(int0, int5));
            if ((CC_FIND(comp(1311, 568), int5) == 1)) {  // mtxmgt:modular_pet_texture_control
                CC_SETOPCURSOR(1, 46);
            };
            script4512(85918263, (30 - 8), (30 - 8), 4, (int8 + 4), script2737(int0, int5));
            if ((script1529(int0, int5) == 0)) {
                script4512(85918263, 14, 18, 18, (int8 + 15), 10983);
            };
            int5 = (int5 + 1);
            int8 = (int8 + (30 + 4));
        };
    };
    return;
}