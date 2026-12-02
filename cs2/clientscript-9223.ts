//
function script9223(int0: number, int1: number, int2: number, int3: number): void {
    script3843();
    if ((((int0 != comp(1464, 15) /*toplevel_v2_worn:item_layer*/) && (int0 != comp(1462, 31) /*toplevel_v2_parent_suboverlay_worn:item_layer*/)) && (int0 != comp(517, 28) /*bank:item_layer*/))) {
        return;
    };
    if ((script7980(int2) != -1)) {
        stack(int0);
        script7002(int1, int2, int3);
        return;
    } else if ((((int2 == comp(365, 20)) && (int3 > 3200)) && (int3 <= (3200 + (18 * 14))))) {  // settings:set_value
        stack(int0);
        script7002(int1, int2, int3);
        return;
    };
    if ((script8053(int2) == 1)) {
        return;
    };
    var int4 = -1;
    switch (int2) {
        case 96534533:
        case 96600072:
        case 33882127: {
            int4 = 93;
            break;
        }
        case 33882147: {
            return;
        }
        default: {
            script8918(int0, 94, int1, int2, int3);
            return;
        }
    };
    var int5 = -1 as obj;
    var int6 = -1 as obj;
    if (((int4 != -1) && (CC_FIND(int0, int1) == 1))) {
        if ((int3 == -1)) {
            script9217(int4, 0, CC_GETINVOBJECT(), int1);
        } else if ((CC_FIND[1](int2, int3) == 1)) {
            int6 = CC_GETINVOBJECT();
            int5 = CC_GETINVOBJECT[1]();
            if ((int5 == -1 as obj)) {
                script9218(int4, 0, int6, int1, int3);
            } else if ((OC_WEARPOS(int6) == OC_WEARPOS(int5))) {
                script9214(int5, int4, int3, 1);
            } else if ((OC_WEARPOS(int5) != -1)) {
                if ((OC_WEARPOS(int6) == 5)) {
                    if ((OC_WEARPOS2(int5) == 5)) {
                        script9214(int5, int4, int3, 1);
                    } else if ((OC_WEARPOS(int6) == 3)) {
                        if ((OC_WEARPOS2(int5) == 3)) {
                            script9214(int5, int4, int3, 1);
                        } else if ((OC_WEARPOS2(int6) == 5)) {
                            if ((OC_WEARPOS(int5) == 5)) {
                                script9214(int5, int4, int3, 1);
                            } else if ((OC_WEARPOS2(int6) == 3)) {
                                if ((OC_WEARPOS(int5) == 3)) {
                                    script9214(int5, int4, int3, 1);
                                } else {
                                    script9217(int4, 0, CC_GETINVOBJECT(), int1);
                                };
                            } else {
                                script9217(int4, 0, CC_GETINVOBJECT(), int1);
                            };
                        } else if ((OC_WEARPOS2(int6) == 3)) {
                            if ((OC_WEARPOS(int5) == 3)) {
                                script9214(int5, int4, int3, 1);
                            } else {
                                script9217(int4, 0, CC_GETINVOBJECT(), int1);
                            };
                        } else {
                            script9217(int4, 0, CC_GETINVOBJECT(), int1);
                        };
                    } else if ((OC_WEARPOS2(int6) == 5)) {
                        if ((OC_WEARPOS(int5) == 5)) {
                            script9214(int5, int4, int3, 1);
                        } else if ((OC_WEARPOS2(int6) == 3)) {
                            if ((OC_WEARPOS(int5) == 3)) {
                                script9214(int5, int4, int3, 1);
                            } else {
                                script9217(int4, 0, CC_GETINVOBJECT(), int1);
                            };
                        } else {
                            script9217(int4, 0, CC_GETINVOBJECT(), int1);
                        };
                    } else if ((OC_WEARPOS2(int6) == 3)) {
                        if ((OC_WEARPOS(int5) == 3)) {
                            script9214(int5, int4, int3, 1);
                        } else {
                            script9217(int4, 0, CC_GETINVOBJECT(), int1);
                        };
                    } else {
                        script9217(int4, 0, CC_GETINVOBJECT(), int1);
                    };
                } else if ((OC_WEARPOS(int6) == 3)) {
                    if ((OC_WEARPOS2(int5) == 3)) {
                        script9214(int5, int4, int3, 1);
                    } else if ((OC_WEARPOS2(int6) == 5)) {
                        if ((OC_WEARPOS(int5) == 5)) {
                            script9214(int5, int4, int3, 1);
                        } else if ((OC_WEARPOS2(int6) == 3)) {
                            if ((OC_WEARPOS(int5) == 3)) {
                                script9214(int5, int4, int3, 1);
                            } else {
                                script9217(int4, 0, CC_GETINVOBJECT(), int1);
                            };
                        } else {
                            script9217(int4, 0, CC_GETINVOBJECT(), int1);
                        };
                    } else if ((OC_WEARPOS2(int6) == 3)) {
                        if ((OC_WEARPOS(int5) == 3)) {
                            script9214(int5, int4, int3, 1);
                        } else {
                            script9217(int4, 0, CC_GETINVOBJECT(), int1);
                        };
                    } else {
                        script9217(int4, 0, CC_GETINVOBJECT(), int1);
                    };
                } else if ((OC_WEARPOS2(int6) == 5)) {
                    if ((OC_WEARPOS(int5) == 5)) {
                        script9214(int5, int4, int3, 1);
                    } else if ((OC_WEARPOS2(int6) == 3)) {
                        if ((OC_WEARPOS(int5) == 3)) {
                            script9214(int5, int4, int3, 1);
                        } else {
                            script9217(int4, 0, CC_GETINVOBJECT(), int1);
                        };
                    } else {
                        script9217(int4, 0, CC_GETINVOBJECT(), int1);
                    };
                } else if ((OC_WEARPOS2(int6) == 3)) {
                    if ((OC_WEARPOS(int5) == 3)) {
                        script9214(int5, int4, int3, 1);
                    } else {
                        script9217(int4, 0, CC_GETINVOBJECT(), int1);
                    };
                } else {
                    script9217(int4, 0, CC_GETINVOBJECT(), int1);
                };
            } else {
                script9217(int4, 0, CC_GETINVOBJECT(), int1);
            };
        };
    };
    return;
}