//
function script9870(int0: number): void {
    var int1 = INV_GETOBJ(94 as inv, 3);
    if ((int1 != -1 as obj)) {
        if (((OC_MEMBERS(int1) == 0) || (MAP_MEMBERS() == 1))) {
            IF_SETTEXT(OC_NAME(int1), int0);
        } else {
            IF_SETTEXT("Unarmed", int0);
        };
    } else {
        IF_SETTEXT("Unarmed", int0);
    };
    script2731(int0, -1, 0);
    return;
}