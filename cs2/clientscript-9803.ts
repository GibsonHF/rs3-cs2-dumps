//
function script9803(string0: string): void {
    if ((varclient_4193 == false)) {
        varclient_4193 = true;
    };
    if ((script13749() == 1)) {
        varclient_4193 = true;
    };
    varclient_1090 = 14;
    varclient_1091 = 14;
    IF_SETTEXT(varclient_4192, comp(744, 166));  // loginscreen:auth_cant_log_in_text
    script15700();
    IF_SETTEXT(string0, comp(744, 150));  // loginscreen:com_150
    script3239(14, 1);
    script3230();
    return;
}