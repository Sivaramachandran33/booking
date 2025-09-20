// Copyright (c) 2025, siva and contributors
// For license information, please see license.txt

 frappe.ui.form.on("Flight", {
 	refresh(frm) {
        
        frm.add_custom_button("Calculate Fare", () => {
            if (frm.doc.per_km_amount && frm.doc.per_distance) {
                let fare = frm.doc.per_distance* frm.doc.per_km_amount;

                frappe.msgprint({
                    title: "Fare Calculation",
                    message: "Total Fare = " + fare,
                    indicator: "blue"
                });
            } else {
                frappe.msgprint("Please enter both Per Km and Distance.");
            }
        }, "Actions");


 	},
 });

 

 