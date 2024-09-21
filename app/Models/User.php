<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use OwenIt\Auditing\Contracts\Auditable;

class User extends Authenticatable implements Auditable
{
    use HasApiTokens, HasFactory, Notifiable, \OwenIt\Auditing\Auditable;

    // Remove a senha da coluna new_values
    protected $auditExclude = [
        'password',
    ];
    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'name',
        'email',
        'password',
        'role',
    ];
    
    /**
     * The attributes that should be hidden for serialization.
     *
     * @var array<int, string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The attributes that should be cast.
     *
     * @var array<string, string>
     */
    protected $casts = [
        'email_verified_at' => 'datetime',
    ];

    public static function getQuery()
    {
        return self::query()->where('is_active', true);
    }

    public static function getUsers(User $currentUser)
    {
        $query = self::getQuery();
        if (!$currentUser->is_superuser) {
            $query = self::getQuery()->where('id', $currentUser->id);
        }
        return $query;
    }

    public static function getById(User $currentUser, int $id)
    {
        // $query = self::getQuery();
        // if (!$currentUser->is_superuser){
        //     $query = self::getQuery()->where('id', $currentUser->id);
        // }
        $users = self::getUsers($currentUser)->find($id);
        return $users;
    }
}
