# Copyright (c) 2025, siva and contributors
# For license information, please see license.txt

import frappe
from frappe.model.document import Document

class Reservation(Document):
    def before_save(self):
       
        self.calculate_fare = 0
        self.total_amount = 0

       
        if self.flight_name:
            flight_name_doc = frappe.get_doc("Flight", self.flight_name)

            if flight_name_doc.calculate_fare:
                self.calculate_fare = flight_name_doc.calculate_fare

       
        if self.no_of_ticket and self.calculate_fare:
            self.total_amount = self.no_of_ticket * self.calculate_fare
                   






