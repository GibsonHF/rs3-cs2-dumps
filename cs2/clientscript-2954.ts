//[proc,login_popup_close]
function script2954(int0: number): void {
    if ((IF_GETHIDE(comp(744, 174)) == false)) {  // loginscreen:com_174
        script15687(varclient_1089);
        script15664(48758968, 48759140, 48759139);
    };
    if ((IF_GETHIDE(comp(744, 350)) == false)) {  // loginscreen:create
        IF_SETTEXT("", comp(744, 358));  // loginscreen:dropdown_scrollbar
        script15664(48759141, 48758967, 48758966);
        IF_SETHIDE(true, comp(744, 358));  // loginscreen:dropdown_scrollbar
        IF_SETHIDE(true, comp(744, 350));  // loginscreen:create
    };
    if ((int0 == 1)) {
        script4142(-1);
        script2940(varclient_1089);
    };
    return;
}