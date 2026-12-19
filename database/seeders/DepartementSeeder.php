<?php

namespace Database\Seeders;

use App\Models\Departement;
use Illuminate\Database\Seeder;

class DepartementSeeder extends Seeder
{
    public function run(): void
    {
        $departments = [
            [
                'nama' => 'Information technology',
                'code' => 'IT',
                'module' => 'admin',
            ],
            [
                'nama' => 'Warehouse',
                'code' => 'WHS',
                'module' => 'warehouse',
            ],
            [
                'nama' => 'Procurement',
                'code' => 'PRC',
                'module' => 'procurement',
            ],
            [
                'nama' => 'Logistic',
                'code' => 'LOG',
                'module' => 'logistic',
            ],
        ];

        foreach ($departments as $department) {
            Departement::updateOrCreate(
                ['code' => $department['code']],
                $department
            );
        }
    }
}
