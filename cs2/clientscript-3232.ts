//[proc,login_popup_full]
function script3232(int0: number, int1: number, int2: number, string0: string, string1: string): void {
    if ((IF_GETHIDE(comp(744, 350)) == false)) {  // loginscreen:create
        return;
    };
    if ((varclient_174 != 102)) {
        varclient_1089 = varclient_174;
    };
    script15651(102);
    if ((strcmp(string1, "") == 0)) {
        IF_SETHIDE(true, comp(744, 358));  // loginscreen:dropdown_scrollbar
    } else {
        IF_SETHIDE(false, comp(744, 358));  // loginscreen:dropdown_scrollbar
        IF_SETTEXT(string1, comp(744, 358));  // loginscreen:dropdown_scrollbar
    };
    script15687(varclient_1089);
    IF_SETHIDE(false, comp(744, 350));  // loginscreen:create
    IF_SETHIDE(false, comp(744, 354));  // loginscreen:dropdown_scroller
    IF_SETHIDE(true, comp(744, 94));  // loginscreen:username_input_group_graphic_active
    IF_SETTEXT(string0, comp(744, 357));  // loginscreen:dropdown_build
    IF_CLEARSCRIPTHOOKS(comp(744, 357));  // loginscreen:dropdown_build
    IF_CLEAROPS(comp(744, 357));  // loginscreen:dropdown_build
    if ((int0 == 16)) {
        IF_SETOP(1, "Goto", comp(744, 357));  // loginscreen:dropdown_build
        IF_SETOPBASE("Link", comp(744, 357));  // loginscreen:dropdown_build
        IF_SETONOP(callback(script15228, 22), comp(744, 357));  // loginscreen:dropdown_build
    };
    varclient_1092 = 0;
    IF_SETONTIMER(callback(), comp(744, 355));  // loginscreen:dropdown_highlight
    IF_SETGRAPHIC(int2, comp(744, 356));  // loginscreen:dropdown_list
    IF_SETSIZE(76, 63, 0, 0, comp(744, 356));  // loginscreen:dropdown_list
    IF_SETPOSITION(0, 5, 1, 0, comp(744, 356));  // loginscreen:dropdown_list
    script2952(48759142, int0);
    return;
}