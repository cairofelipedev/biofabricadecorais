<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Client extends Model
{
    use HasFactory;

    protected $table = 'clients';

    protected $fillable = [
        'name',
        'email',
        'cpf_cnpj',
        'street',
        'number',
        'complement',
        'locality',
        'city',
        'region_code',
        'country',
        'postal_code',
        'type',
        'whatsapp',
        'status'
    ];

    public function mapType($types)
    {
        $typeMap = [
            '3' => 'Biotutor',
            '1' => 'Bioturista',
            '2' => 'Cliente da Loja'
        ];

        $typesArray = explode(',', $types);
        $mappedTypes = array_map(function ($type) use ($typeMap) {
            return $typeMap[$type] ?? 'Desconhecido';
        }, $typesArray);

        return implode(', ', $mappedTypes);
    }
}
