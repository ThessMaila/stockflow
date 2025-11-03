<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;
use Spatie\Permission\Models\Permission;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // Create roles
        $adminRole = Role::firstOrCreate(['name' => 'admin']);
        $vendeurRole = Role::firstOrCreate(['name' => 'vendeur']);
        $clientRole = Role::firstOrCreate(['name' => 'client']);

        // Create admin user
        $admin = User::firstOrCreate(
            ['email' => 'admin@stockflow.com'],
            [
                'name' => 'Admin User',
                'password' => Hash::make('admin123'),
                'phone' => '+226 70 12 34 56',
                'address' => 'Ouagadougou, Burkina Faso',
                'is_active' => true,
            ]
        );
        if (!$admin->hasRole('admin')) {
            $admin->assignRole('admin');
        }

        // Create vendeur user
        $vendeur = User::firstOrCreate(
            ['email' => 'vendeur@stockflow.com'],
            [
                'name' => 'Vendeur User',
                'password' => Hash::make('vendeur123'),
                'phone' => '+226 76 54 32 10',
                'address' => 'Bobo-Dioulasso, Burkina Faso',
                'is_active' => true,
            ]
        );
        if (!$vendeur->hasRole('vendeur')) {
            $vendeur->assignRole('vendeur');
        }

        // Create client user
        $client = User::firstOrCreate(
            ['email' => 'client@stockflow.com'],
            [
                'name' => 'Client User',
                'password' => Hash::make('client123'),
                'phone' => '+226 78 90 12 34',
                'address' => 'Koudougou, Burkina Faso',
                'is_active' => true,
            ]
        );
        if (!$client->hasRole('client')) {
            $client->assignRole('client');
        }

        // Create categories
        $categories = [
            [
                'name' => 'Électronique',
                'description' => 'Produits électroniques et accessoires',
                'slug' => 'electronique',
            ],
            [
                'name' => 'Vêtements',
                'description' => 'Vêtements et accessoires de mode',
                'slug' => 'vetements',
            ],
            [
                'name' => 'Alimentation',
                'description' => 'Produits alimentaires et boissons',
                'slug' => 'alimentation',
            ],
            [
                'name' => 'Maison & Jardin',
                'description' => 'Articles pour la maison et le jardin',
                'slug' => 'maison-jardin',
            ],
            [
                'name' => 'Sports & Loisirs',
                'description' => 'Équipements sportifs et loisirs',
                'slug' => 'sports-loisirs',
            ],
        ];

        foreach ($categories as $category) {
            Category::firstOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }

        // Create products - Prix en FCFA (Burkina Faso)
        $products = [
            // Électronique
            [
                'category_id' => 1,
                'name' => 'Smartphone Samsung A15',
                'sku' => 'ELEC-001',
                'description' => 'Smartphone Android avec écran HD',
                'price' => 85000,
                'cost_price' => 65000,
                'stock_quantity' => 50,
                'min_stock_level' => 10,
            ],
            [
                'category_id' => 1,
                'name' => 'Ordinateur Portable HP',
                'sku' => 'ELEC-002',
                'description' => 'Laptop Core i5, 8GB RAM, 256GB SSD',
                'price' => 350000,
                'cost_price' => 280000,
                'stock_quantity' => 30,
                'min_stock_level' => 5,
            ],
            [
                'category_id' => 1,
                'name' => 'Écouteurs Bluetooth',
                'sku' => 'ELEC-003',
                'description' => 'Écouteurs sans fil avec micro',
                'price' => 15000,
                'cost_price' => 10000,
                'stock_quantity' => 100,
                'min_stock_level' => 20,
            ],
            // Vêtements
            [
                'category_id' => 2,
                'name' => 'Chemise Homme',
                'sku' => 'VET-001',
                'description' => 'Chemise en coton pour homme',
                'price' => 8000,
                'cost_price' => 5000,
                'stock_quantity' => 200,
                'min_stock_level' => 50,
            ],
            [
                'category_id' => 2,
                'name' => 'Pantalon Jean',
                'sku' => 'VET-002',
                'description' => 'Jean classique confortable',
                'price' => 12000,
                'cost_price' => 8000,
                'stock_quantity' => 8,
                'min_stock_level' => 15,
            ],
            [
                'category_id' => 2,
                'name' => 'Boubou Traditionnel',
                'sku' => 'VET-003',
                'description' => 'Boubou brodé fait main',
                'price' => 35000,
                'cost_price' => 25000,
                'stock_quantity' => 25,
                'min_stock_level' => 5,
            ],
            // Alimentation
            [
                'category_id' => 3,
                'name' => 'Riz Parfumé 25kg',
                'sku' => 'ALIM-001',
                'description' => 'Sac de riz parfumé de qualité',
                'price' => 18000,
                'cost_price' => 15000,
                'stock_quantity' => 150,
                'min_stock_level' => 30,
            ],
            [
                'category_id' => 3,
                'name' => 'Huile Végétale 5L',
                'sku' => 'ALIM-002',
                'description' => 'Bidon d\'huile végétale 5 litres',
                'price' => 7500,
                'cost_price' => 6000,
                'stock_quantity' => 5,
                'min_stock_level' => 20,
            ],
            // Maison & Jardin
            [
                'category_id' => 4,
                'name' => 'Ventilateur sur Pied',
                'sku' => 'MAIS-001',
                'description' => 'Ventilateur 3 vitesses avec télécommande',
                'price' => 25000,
                'cost_price' => 18000,
                'stock_quantity' => 20,
                'min_stock_level' => 5,
            ],
            [
                'category_id' => 4,
                'name' => 'Matelas Mousse 2 Places',
                'sku' => 'MAIS-002',
                'description' => 'Matelas confortable 140x190cm',
                'price' => 45000,
                'cost_price' => 35000,
                'stock_quantity' => 60,
                'min_stock_level' => 15,
            ],
            // Sports & Loisirs
            [
                'category_id' => 5,
                'name' => 'Vélo VTT',
                'sku' => 'SPORT-001',
                'description' => 'Vélo tout terrain robuste',
                'price' => 120000,
                'cost_price' => 95000,
                'stock_quantity' => 15,
                'min_stock_level' => 3,
            ],
            [
                'category_id' => 5,
                'name' => 'Ballon de Football',
                'sku' => 'SPORT-002',
                'description' => 'Ballon de foot taille officielle',
                'price' => 5000,
                'cost_price' => 3500,
                'stock_quantity' => 80,
                'min_stock_level' => 20,
            ],
        ];

        foreach ($products as $product) {
            Product::firstOrCreate(
                ['sku' => $product['sku']],
                $product
            );
        }

        $this->command->info('Database seeded successfully!');
        $this->command->info('Admin: admin@stockflow.com / admin123');
        $this->command->info('Vendeur: vendeur@stockflow.com / vendeur123');
        $this->command->info('Client: client@stockflow.com / client123');
    }
}
