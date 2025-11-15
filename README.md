Deadlock Avoidance Project
Overview

This project demonstrates deadlock avoidance in operating systems using a C++ implementation. The algorithm checks whether a safe sequence of processes exists based on available resources, required resources, and remaining needs of each process. If a safe sequence exists, the program outputs the order in which processes can execute without causing a deadlock.

The project has been implemented in C++, but the concepts are applicable for a TypeScript version as well.

Algorithm

The algorithm is based on Banker's Algorithm:

Input:

Number of processes (n)

Number of resource types (r)

Available units of each resource

Maximum resource requirement for each process

Current need of each process

Steps:

Check for processes that can execute with currently available resources.

If a process can execute:

Allocate resources to it

Add it to the safe sequence

Release its resources back to the available pool after execution

Repeat until all processes are executed or no more processes can execute.

Output:

If a safe sequence exists, display the order of execution.

If no safe state exists, notify that deadlock is possible.

C++ Implementation

The main components of the program are:

canExecute function: Checks if a process can execute given available resources.

get_order_of_process_sequence_for_dead_lock_avoidance function: Determines the safe sequence using an iterative approach.

main function: Handles user input and outputs the safe sequence.

#include<bits/stdc++.h>
using namespace std;

// Check if a process can execute
bool canExecute(vector<int>& need, vector<int>& available) {
    int n = need.size();
    for(int i = 0; i < n; i++) {
        if(need[i] > available[i]) return false;
    }
    return true;
}

// Get order of process execution
void get_order_of_process_sequence_for_dead_lock_avoidance(
    int n, int r, vector<int>& available,
    vector<vector<int>>& required, vector<vector<int>>& need,
    vector<int>& ans
) {
    unordered_set<int> st;
    while(st.size() < n) {
        int count = 0;
        for(int i = 0; i < n; i++) {
            if(st.find(i) != st.end()) continue;
            if(canExecute(need[i], available)) {
                ans.push_back(i);
                st.insert(i);
                count++;
                for(int j = 0; j < r; j++) {
                    available[j] += required[i][j];
                }
            }
        }
        if(count == 0) {
            cout << "Safe state is not possible";
            return;
        }
    }
}

int main() {
    int n, r;
    cout << "Enter number of processes: ";
    cin >> n;
    cout << "Enter number of resources: ";
    cin >> r;

    vector<int> available(r);
    cout << "Enter number of available resources: ";
    for(int i = 0; i < r; i++) cin >> available[i];

    vector<vector<int>> required(n, vector<int>(r));
    vector<vector<int>> need(n, vector<int>(r));

    for(int i = 0; i < n; i++) {
        cout << "Enter required resources for process P" << i << ": ";
        for(int j = 0; j < r; j++) cin >> required[i][j];
    }

    for(int i = 0; i < n; i++) {
        cout << "Enter needed resources for process P" << i << ": ";
        for(int j = 0; j < r; j++) cin >> need[i][j];
    }

    vector<int> ans;
    get_order_of_process_sequence_for_dead_lock_avoidance(n, r, available, required, need, ans);

    if(ans.size() < n) return 0;
    cout << "The order of processes to execute: ";
    for(int i = 0; i < n; i++) cout << ans[i] << " ";
    return 0;
}

Sample Input
Enter number of processes: 5
Enter number of resources: 3
Enter available resources: 3 3 2

Enter required resources for process P0: 2 1 1
Enter required resources for process P1: 1 1 1
Enter required resources for process P2: 1 1 2
Enter required resources for process P3: 1 2 1
Enter required resources for process P4: 1 1 1

Enter needed resources for process P0: 1 0 1
Enter needed resources for process P1: 1 1 0
Enter needed resources for process P2: 0 1 1
Enter needed resources for process P3: 1 1 0
Enter needed resources for process P4: 0 0 1

Sample Output
The order of processes to execute: 1 4 0 3 2

Features

Checks for safe state before executing processes.

Detects if deadlock is unavoidable.

Can handle multiple processes and multiple resource types.

Notes

This implementation can be adapted to TypeScript for educational simulations in a web environment.

The user inputs are interactive via console, but they can be replaced with static JSON inputs for automation.
