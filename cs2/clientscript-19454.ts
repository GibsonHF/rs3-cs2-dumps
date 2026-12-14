//
function script19454(int0: number, int1: number, int2: number, string0: string, string1: string, string2: string, string3: string, string4: string, string5: string, string6: string, string7: string): void {
    IF_SETTEXT(string0, comp(1648, 14));  // group_ironman_overview:entry_group_name
    IF_SETTEXT(string1, comp(1648, 15));  // group_ironman_overview:entry_group_leader
    IF_SETTEXT(string2, comp(1648, 16));  // group_ironman_overview:entry_group_type
    IF_SETTEXT(string3, comp(1648, 18));  // group_ironman_overview:entry_group_creation
    IF_SETTEXT(string4, comp(1648, 17));  // group_ironman_overview:entry_group_size
    IF_SETENABLED(int0, comp(1648, 20));  // group_ironman_overview:button_rename
    IF_SETTEXT(string5, comp(1648, 20));  // group_ironman_overview:button_rename
    IF_SETENABLED(int1, comp(1648, 22));  // group_ironman_overview:button_resign
    IF_SETTEXT(string6, comp(1648, 22));  // group_ironman_overview:button_resign
    IF_SETENABLED(int2, comp(1648, 21));  // group_ironman_overview:button_downgrade
    IF_SETTEXT(string7, comp(1648, 21));  // group_ironman_overview:button_downgrade
    return;
}