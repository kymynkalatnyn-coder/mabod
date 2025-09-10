#include <iostream>
#include <vector>
#include <string>
using namespace std;

struct OrderItem {
    string name;
    double price;
};

class Order {
    vector<OrderItem> items;
public:
    void addItem(const string& name, double price) {
        items.push_back({name, price});
    }

    void printBill() {
        double total = 0;
        cout << "\n🧾 فاتورة الطلب:\n";
        cout << "----------------------\n";
        for (auto &i : items) {
            cout << "- " << i.name << " : " << i.price << "$\n";
            total += i.price;
        }
        cout << "----------------------\n";
        cout << "المجموع الكل
