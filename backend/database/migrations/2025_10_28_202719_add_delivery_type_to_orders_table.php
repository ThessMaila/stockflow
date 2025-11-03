<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('orders', function (Blueprint $table) {
            // Type de livraison : local (dans le pays) ou international (hors du pays)
            $table->enum('delivery_type', ['local', 'international'])->default('local')->after('status');
            
            // Pays de destination (pour livraison internationale)
            $table->string('destination_country')->nullable()->after('delivery_type');
            
            // Frais de livraison calculés selon le type
            $table->decimal('delivery_fee', 10, 2)->default(0)->after('destination_country');
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::table('orders', function (Blueprint $table) {
            //
        });
    }
};
