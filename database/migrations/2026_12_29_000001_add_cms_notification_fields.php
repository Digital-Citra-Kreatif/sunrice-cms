<?php

declare(strict_types=1);

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('sunrice_forms', fn (Blueprint $table) => $table->string('receipt_field')->nullable());
    }

    public function down(): void
    {
        Schema::table('sunrice_forms', fn (Blueprint $table) => $table->dropColumn('receipt_field'));
    }
};
